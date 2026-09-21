import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

test('dsh-theme-eyecare client integration & contract verification', () => {
  const clientPath = path.resolve(__dirname, '../src/client.js')
  const clientCode = fs.readFileSync(clientPath, 'utf8')

  let loadedBundle = null
  const mockModuleLoader = {
    load: (bundle) => {
      loadedBundle = bundle
    }
  }

  // Mock global environment
  const originalWindow = globalThis.window
  const originalModuleLoader = globalThis.__ModuleLoader__
  const originalLocalStorage = globalThis.localStorage
  const originalDocument = globalThis.document

  const storage = new Map()
  globalThis.localStorage = {
    getItem: (k) => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: (k) => storage.delete(k),
    clear: () => storage.clear()
  }

  const createdElements = []
  globalThis.document = {
    getElementById: (id) => createdElements.find((e) => e.id === id) || null,
    createElement: (tag) => {
      const el = { tagName: tag, id: '', textContent: '', style: {} }
      return el
    },
    head: {
      appendChild: (el) => {
        createdElements.push(el)
      }
    }
  }

  globalThis.window = {
    __ModuleLoader__: mockModuleLoader,
    localStorage: globalThis.localStorage,
    document: globalThis.document
  }
  globalThis.__ModuleLoader__ = mockModuleLoader

  try {
    eval(clientCode)

    assert.ok(loadedBundle, 'Bundle must be registered via __ModuleLoader__.load')
    assert.equal(loadedBundle.id, 'dsh-theme-eyecare')

    // Mock React
    let stateIdx = 0
    const stateList = []
    const listeners = new Set()

    const mockReact = {
      createElement: (type, props, ...children) => {
        return { type, props: props || {}, children: children.flat().filter((c) => c !== null && c !== undefined) }
      },
      useEffect: (fn, deps) => {
        fn()
      },
      useState: (initial) => {
        const val = typeof initial === 'function' ? initial() : initial
        return [val, () => {}]
      }
    }

    const clientExports = loadedBundle.factory((mod) => {
      if (mod === 'react') return mockReact
      throw new Error('Unknown module: ' + mod)
    })

    assert.deepEqual(clientExports.inject, ['slots'])
    assert.equal(typeof clientExports.apply, 'function')

    const registeredSlots = []
    const mockCtx = {
      effect: (fn) => fn(),
      slots: {
        inject: (slotName, fn) => fn(),
        register: (options, componentFactory) => {
          registeredSlots.push({ options, componentFactory })
        }
      }
    }

    clientExports.apply(mockCtx)

    // 1. 验证 settings.general.item 注册
    const settingsSlot = registeredSlots.find((s) => s.options.name === 'settings.general.item')
    assert.ok(settingsSlot, 'settings.general.item must be registered')
    assert.equal(settingsSlot.options.id, 'eyecare-theme-row')
    assert.equal(settingsSlot.options.order, 12)

    // 2. 验证 sidebar.footer.action 注册
    const footerSlot = registeredSlots.find((s) => s.options.name === 'sidebar.footer.action')
    assert.ok(footerSlot, 'sidebar.footer.action must be registered')
    assert.equal(footerSlot.options.id, 'eyecare-quick-toggle')
    assert.equal(footerSlot.options.order, 100, 'Must be order 100 to stay strictly at the bottom')

    // 3. 验证渲染组件
    // 设置行组件渲染
    const settingsComp = settingsSlot.componentFactory()
    assert.ok(settingsComp)
    const settingsVNode = settingsComp.type(settingsComp.props)
    assert.ok(settingsVNode)
    assert.equal(settingsVNode.children.length, 3, 'Settings row should have header, cards, and quick-toggle switch')

    // 快捷项展开态 (wide === true) - 与其它状态条完全对齐的 28px 胶囊容器
    const wideComp = footerSlot.componentFactory({ wide: true })
    assert.ok(wideComp)
    const wideVNode = wideComp.type(wideComp.props)
    assert.ok(wideVNode)
    assert.equal(wideVNode.type, 'div')
    assert.equal(wideVNode.props.style.height, 28)
    assert.equal(wideVNode.props.style.background, 'transparent')
    assert.equal(wideVNode.props.style.border, '1px solid var(--dsw-alias-border-l1)')
    assert.equal(wideVNode.props.style.borderRadius, 6)
    assert.equal(wideVNode.children.length, 4, 'Wide footer should render 4 parallel buttons for direct selection')

    const [btnDefault, btnGreen, btnParchment, btnOcean] = wideVNode.children
    assert.equal(btnDefault.props['aria-label'], '默认原色')
    assert.equal(btnGreen.props['aria-label'], '柔和豆沙绿')
    assert.equal(btnParchment.props['aria-label'], '暖阳羊皮纸')
    assert.equal(btnOcean.props['aria-label'], '远峰蓝灰')

    // 快捷项折叠态 (wide === false) - 紧凑单键徽标（32x32，对齐其它状态条）
    const railComp = footerSlot.componentFactory({ wide: false })
    assert.ok(railComp)
    const railVNode = railComp.type(railComp.props)
    assert.ok(railVNode)
    assert.equal(railVNode.type, 'button')
    assert.equal(railVNode.props.style.width, 32)
    assert.equal(railVNode.props.style.height, 32)
    assert.equal(railVNode.props.style.borderRadius, 6)
    assert.equal(railVNode.props.style.border, '1px solid var(--dsw-alias-border-l1)')

    // 4. 验证并排按钮直接点击切换逻辑
    btnGreen.props.onClick({ stopPropagation: () => {} })
    assert.equal(globalThis.localStorage.getItem('dsh_eyecare_theme'), 'green')

    btnParchment.props.onClick({ stopPropagation: () => {} })
    assert.equal(globalThis.localStorage.getItem('dsh_eyecare_theme'), 'parchment')

    btnOcean.props.onClick({ stopPropagation: () => {} })
    assert.equal(globalThis.localStorage.getItem('dsh_eyecare_theme'), 'ocean')

    btnDefault.props.onClick({ stopPropagation: () => {} })
    assert.equal(globalThis.localStorage.getItem('dsh_eyecare_theme'), 'default')

    // 验证折叠态单键轮换
    railVNode.props.onClick({ stopPropagation: () => {} })
    assert.equal(globalThis.localStorage.getItem('dsh_eyecare_theme'), 'green')

    // 5. 验证开关关闭后快捷项隐藏
    const switchDiv = settingsVNode.children[2]
    const switchBtn = switchDiv.children[1]
    assert.equal(switchBtn.props.role, 'switch')
    assert.equal(switchBtn.props['aria-checked'], true)

    // 点击开关关闭
    switchBtn.props.onClick()
    assert.equal(globalThis.localStorage.getItem('dsh_eyecare_quick_toggle'), 'false')

    // 再次渲染 footer action 应返回 null
    const hiddenComp = footerSlot.componentFactory({ wide: true })
    const hiddenVNode = hiddenComp.type(hiddenComp.props)
    assert.equal(hiddenVNode, null, 'Footer quick toggle must return null when disabled')

    // 重新渲染 settingsVNode 获取更新后的 switchBtn，再次点击开关开启
    const updatedSettingsComp = settingsSlot.componentFactory()
    const updatedSettingsVNode = updatedSettingsComp.type(updatedSettingsComp.props)
    const updatedSwitchBtn = updatedSettingsVNode.children[2].children[1]
    assert.equal(updatedSwitchBtn.props['aria-checked'], false)

    updatedSwitchBtn.props.onClick()
    assert.equal(globalThis.localStorage.getItem('dsh_eyecare_quick_toggle'), 'true')
    const reShowComp = footerSlot.componentFactory({ wide: true })
    const reShowVNode = reShowComp.type(reShowComp.props)
    assert.ok(reShowVNode, 'Footer quick toggle must return button when re-enabled')

  } finally {
    globalThis.window = originalWindow
    globalThis.__ModuleLoader__ = originalModuleLoader
    globalThis.localStorage = originalLocalStorage
    globalThis.document = originalDocument
  }
})
