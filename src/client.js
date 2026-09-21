/**
 * dsh-theme-eyecare — Eye-care themes & color palette switcher for DeepSeek Harness
 */
window.__ModuleLoader__.load({
  id: 'dsh-theme-eyecare',
  factory: (require) => {
    const module = { exports: {} }
    const exports = module.exports
    const React = require('react')
    const h = React.createElement
    const { useEffect, useState } = React

    const STORAGE_KEY = 'dsh_eyecare_theme'
    const STORAGE_QUICK_TOGGLE_KEY = 'dsh_eyecare_quick_toggle'

    // 全局双向同步响应式 Store
    const listeners = new Set()
    const store = {
      theme: 'default',
      showQuickToggle: true,
      init() {
        try {
          const savedTheme = localStorage.getItem(STORAGE_KEY)
          if (savedTheme) store.theme = savedTheme
          const savedQuickToggle = localStorage.getItem(STORAGE_QUICK_TOGGLE_KEY)
          if (savedQuickToggle !== null) {
            store.showQuickToggle = savedQuickToggle === 'true'
          }
        } catch (e) {}
      },
      setTheme(newTheme) {
        if (store.theme === newTheme) return
        store.theme = newTheme
        try {
          localStorage.setItem(STORAGE_KEY, newTheme)
        } catch (e) {}
        applyThemeCss(newTheme)
        store.notify()
      },
      setShowQuickToggle(val) {
        const boolVal = Boolean(val)
        if (store.showQuickToggle === boolVal) return
        store.showQuickToggle = boolVal
        try {
          localStorage.setItem(STORAGE_QUICK_TOGGLE_KEY, String(boolVal))
        } catch (e) {}
        store.notify()
      },
      cycleNextTheme() {
        const order = ['default', 'green', 'parchment', 'ocean']
        const idx = order.indexOf(store.theme)
        const next = order[(idx + 1) % order.length]
        store.setTheme(next)
      },
      subscribe(listener) {
        listeners.add(listener)
        return () => listeners.delete(listener)
      },
      notify() {
        for (const l of listeners) {
          try {
            l()
          } catch (e) {}
        }
      }
    }
    store.init()

    const PALETTES = {
      default: '',
      green: `
        body:not([data-ds-dark-theme]) {
          --dsw-alias-bg-base: #eaf3ec !important;
          --dsw-alias-bg-layer-1: #f5f9f6 !important;
          --dsw-alias-bg-layer-2: #deecdf !important;
          --dsw-alias-bg-overlay: #f5f9f6 !important;
          --dsw-specific-sidebar-fill: #e0ece2 !important;
          --dsw-specific-bubble: #d4ebd8 !important;
          --dsw-specific-input-major: #f5f9f6 !important;
          --dsw-alias-bg-module-platform: #deecdf !important;
          --dsw-alias-markdown-code-block: #dbeade !important;
          --dsw-alias-label-primary: #1b3323 !important;
          --dsw-alias-label-secondary: #486450 !important;
          --dsw-alias-border-l1: #cde1d1 !important;
          --dsw-alias-border-l2: #b5cfba !important;
          --dsw-alias-brand-primary: #2d8a4e !important;
          --dsw-alias-interactive-bg-hover: #dceade !important;
        }
        body:not([data-ds-dark-theme]) code:not(pre code) {
          background: #dbeade !important;
          color: #1b5e20 !important;
          border: 1px solid #c4dcbe !important;
          border-radius: 4px !important;
          padding: 1px 5px !important;
        }
        body[data-ds-dark-theme] {
          --dsw-alias-bg-base: #131c16 !important;
          --dsw-alias-bg-layer-1: #1b261f !important;
          --dsw-alias-bg-layer-2: #24332a !important;
          --dsw-alias-bg-overlay: #1b261f !important;
          --dsw-specific-sidebar-fill: #0f1611 !important;
          --dsw-specific-bubble: #223528 !important;
          --dsw-specific-input-major: #1b261f !important;
          --dsw-alias-bg-module-platform: #24332a !important;
          --dsw-alias-markdown-code-block: #1c2b20 !important;
          --dsw-alias-label-primary: #d6e8dc !important;
          --dsw-alias-label-secondary: #8da898 !important;
          --dsw-alias-border-l1: #24382a !important;
          --dsw-alias-border-l2: #304a38 !important;
          --dsw-alias-brand-primary: #4ade80 !important;
          --dsw-alias-interactive-bg-hover: #26382c !important;
        }
        body[data-ds-dark-theme] code:not(pre code) {
          background: #1c2b20 !important;
          color: #86efac !important;
          border: 1px solid #2e4433 !important;
          border-radius: 4px !important;
          padding: 1px 5px !important;
        }
      `,
      parchment: `
        body:not([data-ds-dark-theme]) {
          --dsw-alias-bg-base: #f6f1e5 !important;
          --dsw-alias-bg-layer-1: #fdfbf7 !important;
          --dsw-alias-bg-layer-2: #ede5d3 !important;
          --dsw-alias-bg-overlay: #fdfbf7 !important;
          --dsw-specific-sidebar-fill: #eee6d4 !important;
          --dsw-specific-bubble: #eae0cd !important;
          --dsw-specific-input-major: #fdfbf7 !important;
          --dsw-alias-bg-module-platform: #ede5d3 !important;
          --dsw-alias-markdown-code-block: #ece4cf !important;
          --dsw-alias-label-primary: #2e261d !important;
          --dsw-alias-label-secondary: #665949 !important;
          --dsw-alias-border-l1: #e2d7c0 !important;
          --dsw-alias-border-l2: #d1c3a7 !important;
          --dsw-alias-brand-primary: #b26a22 !important;
          --dsw-alias-interactive-bg-hover: #e8deca !important;
        }
        body:not([data-ds-dark-theme]) code:not(pre code) {
          background: #ece4cf !important;
          color: #8c4b14 !important;
          border: 1px solid #dfd6c0 !important;
          border-radius: 4px !important;
          padding: 1px 5px !important;
        }
        body[data-ds-dark-theme] {
          --dsw-alias-bg-base: #1c1815 !important;
          --dsw-alias-bg-layer-1: #25201c !important;
          --dsw-alias-bg-layer-2: #2f2a24 !important;
          --dsw-alias-bg-overlay: #25201c !important;
          --dsw-specific-sidebar-fill: #171412 !important;
          --dsw-specific-bubble: #312821 !important;
          --dsw-specific-input-major: #25201c !important;
          --dsw-alias-bg-module-platform: #2f2a24 !important;
          --dsw-alias-markdown-code-block: #241e19 !important;
          --dsw-alias-label-primary: #e6ded5 !important;
          --dsw-alias-label-secondary: #aa9c8d !important;
          --dsw-alias-border-l1: #383028 !important;
          --dsw-alias-border-l2: #4d4338 !important;
          --dsw-alias-brand-primary: #f59e0b !important;
          --dsw-alias-interactive-bg-hover: #383028 !important;
        }
        body[data-ds-dark-theme] code:not(pre code) {
          background: #241e19 !important;
          color: #f7b750 !important;
          border: 1px solid #3d332a !important;
          border-radius: 4px !important;
          padding: 1px 5px !important;
        }
      `,
      ocean: `
        body:not([data-ds-dark-theme]) {
          --dsw-alias-bg-base: #edf3f8 !important;
          --dsw-alias-bg-layer-1: #f7fafc !important;
          --dsw-alias-bg-layer-2: #e1ebf4 !important;
          --dsw-alias-bg-overlay: #f7fafc !important;
          --dsw-specific-sidebar-fill: #e3ecf5 !important;
          --dsw-specific-bubble: #d8e6f3 !important;
          --dsw-specific-input-major: #f7fafc !important;
          --dsw-alias-bg-module-platform: #e1ebf4 !important;
          --dsw-alias-markdown-code-block: #e1ebf4 !important;
          --dsw-alias-label-primary: #192736 !important;
          --dsw-alias-label-secondary: #485c70 !important;
          --dsw-alias-border-l1: #cbdbe8 !important;
          --dsw-alias-border-l2: #a5bfd4 !important;
          --dsw-alias-brand-primary: #2b7bc4 !important;
          --dsw-alias-interactive-bg-hover: #dbe7f2 !important;
        }
        body:not([data-ds-dark-theme]) code:not(pre code) {
          background: #e1ebf4 !important;
          color: #1e4f7a !important;
          border: 1px solid #c5dbee !important;
          border-radius: 4px !important;
          padding: 1px 5px !important;
        }
        body[data-ds-dark-theme] {
          --dsw-alias-bg-base: #111822 !important;
          --dsw-alias-bg-layer-1: #17222f !important;
          --dsw-alias-bg-layer-2: #1e2d3e !important;
          --dsw-alias-bg-overlay: #17222f !important;
          --dsw-specific-sidebar-fill: #0e141c !important;
          --dsw-specific-bubble: #1f3044 !important;
          --dsw-specific-input-major: #17222f !important;
          --dsw-alias-bg-module-platform: #1e2d3e !important;
          --dsw-alias-markdown-code-block: #151e29 !important;
          --dsw-alias-label-primary: #dbe6f2 !important;
          --dsw-alias-label-secondary: #8da3ba !important;
          --dsw-alias-border-l1: #223347 !important;
          --dsw-alias-border-l2: #2e4661 !important;
          --dsw-alias-brand-primary: #60a5fa !important;
          --dsw-alias-interactive-bg-hover: #223347 !important;
        }
        body[data-ds-dark-theme] code:not(pre code) {
          background: #151e29 !important;
          color: #93c5fd !important;
          border: 1px solid #233448 !important;
          border-radius: 4px !important;
          padding: 1px 5px !important;
        }
      `
    }

    const OPTIONS = [
      { id: 'default', name: '默认原色', desc: '官方经典蓝调', lightColor: '#ffffff', darkColor: '#151517', accentColor: '#4176e6' },
      { id: 'green', name: '柔和豆沙绿', desc: '舒缓眼肌·防刺眼', lightColor: '#eaf3ec', darkColor: '#131c16', accentColor: '#2d8a4e' },
      { id: 'parchment', name: '暖阳羊皮纸', desc: '柔和纸香·滤蓝光', lightColor: '#f6f1e5', darkColor: '#1c1815', accentColor: '#b26a22' },
      { id: 'ocean', name: '远峰蓝灰', desc: '极简净蓝·低眩光', lightColor: '#edf3f8', darkColor: '#111822', accentColor: '#2b7bc4' }
    ]

    function applyThemeCss(themeId) {
      let tag = document.getElementById('dsh-eyecare-theme-style')
      if (!tag) {
        tag = document.createElement('style')
        tag.id = 'dsh-eyecare-theme-style'
        document.head.appendChild(tag)
      }
      tag.textContent = PALETTES[themeId] || ''
    }

    function useEyecareStore() {
      const [state, setState] = useState(() => ({
        theme: store.theme,
        showQuickToggle: store.showQuickToggle
      }))

      useEffect(() => {
        return store.subscribe(() => {
          setState({
            theme: store.theme,
            showQuickToggle: store.showQuickToggle
          })
        })
      }, [])

      return state
    }

    function EyecareSettingsRow() {
      const { theme: current, showQuickToggle } = useEyecareStore()

      const handleSelect = (id) => {
        store.setTheme(id)
      }

      const handleToggleQuick = () => {
        store.setShowQuickToggle(!showQuickToggle)
      }

      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 14, padding: '16px 0', borderBottom: '1px solid var(--dsw-alias-border-l2)' } }, [
        h('div', { key: 'header', style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' } }, [
          h('span', { style: { fontSize: 14, fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, '护眼色调'),
          h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-label-secondary)' } }, '浅色/深色模式下自适应调节色温与色相')
        ]),
        h('div', { key: 'cards', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10 } },
          OPTIONS.map((opt) => {
            const isSelected = current === opt.id
            return h('button', {
              key: opt.id,
              type: 'button',
              onClick: () => handleSelect(opt.id),
              style: {
                boxSizing: 'border-box',
                border: isSelected ? '2px solid var(--dsw-alias-brand-primary, #4176e6)' : '1px solid var(--dsw-alias-border-l2)',
                background: isSelected ? 'var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-2))' : 'transparent',
                borderRadius: 14,
                padding: '14px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                cursor: 'pointer',
                transition: 'all .15s ease',
                position: 'relative'
              }
            }, [
              h('div', {
                key: 'preview-dot',
                style: {
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${opt.lightColor} 50%, ${opt.darkColor} 50%)`,
                  border: `2px solid ${opt.accentColor}`,
                  boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
                  marginBottom: 2
                }
              }),
              h('span', { style: { fontSize: 13, fontWeight: isSelected ? 600 : 400, color: 'var(--dsw-alias-label-primary)' } }, opt.name),
              h('span', { style: { fontSize: 11, color: 'var(--dsw-alias-label-secondary)', textAlign: 'center', transform: 'scale(0.92)' } }, opt.desc)
            ])
          })
        ),
        // 在左下角显示快捷开关
        h('div', {
          key: 'quick-toggle-setting',
          style: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 4
          }
        }, [
          h('div', { key: 'text', style: { display: 'flex', flexDirection: 'column', gap: 2 } }, [
            h('span', { style: { fontSize: 13, fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, '在左下角显示快捷开关'),
            h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-label-secondary)' } }, '侧边栏底部并排常驻护眼色选择按钮，点击即可直接切换')
          ]),
          h('button', {
            key: 'switch-btn',
            type: 'button',
            role: 'switch',
            'aria-checked': showQuickToggle,
            'aria-label': '在左下角显示快捷开关',
            onClick: handleToggleQuick,
            style: {
              boxSizing: 'border-box',
              width: 40,
              height: 22,
              borderRadius: 11,
              background: showQuickToggle ? 'var(--dsw-alias-brand-primary, #4176e6)' : 'var(--dsw-alias-border-l1, #ccc)',
              border: 'none',
              padding: 2,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              transition: 'background .2s ease, opacity .15s ease',
              position: 'relative'
            }
          }, [
            h('span', {
              key: 'thumb',
              style: {
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: '#ffffff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                transform: showQuickToggle ? 'translateX(18px)' : 'translateX(0px)',
                transition: 'transform .2s cubic-bezier(0.4, 0, 0.2, 1)'
              }
            })
          ])
        ])
      ])
    }

    function QuickToggleFooterAction(props) {
      const wide = props?.wide !== false
      const { theme: currentTheme, showQuickToggle } = useEyecareStore()

      if (!showQuickToggle) return null

      const currentOpt = OPTIONS.find((o) => o.id === currentTheme) || OPTIONS[0]

      if (!wide) {
        // 折叠紧凑态（wide === false）- 参考其他插件状态条尺寸（32x32，border: 1px solid var(--dsw-alias-border-l1)，borderRadius: 6）
        const order = ['default', 'green', 'parchment', 'ocean']
        const nextIdx = (order.indexOf(currentTheme) + 1) % order.length
        const nextOpt = OPTIONS.find((o) => o.id === order[nextIdx]) || OPTIONS[0]
        const tooltipText = `护眼色：${currentOpt.name}（点击切换为：${nextOpt.name}）`

        const handleClick = (e) => {
          if (e && e.stopPropagation) e.stopPropagation()
          store.cycleNextTheme()
        }

        return h('button', {
          type: 'button',
          onClick: handleClick,
          title: tooltipText,
          'aria-label': tooltipText,
          style: {
            boxSizing: 'border-box',
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 6,
            background: 'transparent',
            border: '1px solid var(--dsw-alias-border-l1)',
            cursor: 'pointer',
            padding: 0,
            margin: '2px auto',
            transition: 'background .15s ease, border-color .15s ease',
            color: 'var(--dsw-alias-label-primary)'
          },
          onMouseEnter: (e) => {
            e.currentTarget.style.background = 'var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,0.06))'
          },
          onMouseLeave: (e) => {
            e.currentTarget.style.background = 'transparent'
          }
        }, [
          h('div', {
            style: {
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${currentOpt.lightColor} 50%, ${currentOpt.darkColor} 50%)`,
              border: `1.5px solid ${currentOpt.accentColor}`,
              boxShadow: '0 1px 3px rgba(0,0,0,0.18)',
              flexShrink: 0
            }
          })
        ])
      }

      // 展开宽屏态（wide === true）：与其它状态条完全对齐（高度28px，边框1px solid var(--dsw-alias-border-l1)，透明背景，圆角6px）
      return h('div', {
        className: 'dsh-eyecare-footer-bar',
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 3,
          width: '100%',
          height: 28,
          padding: '2px',
          boxSizing: 'border-box',
          borderRadius: 6,
          background: 'transparent',
          border: '1px solid var(--dsw-alias-border-l1)',
          margin: '2px 0'
        }
      }, OPTIONS.map((opt) => {
        const isSelected = currentTheme === opt.id
        return h('button', {
          key: opt.id,
          type: 'button',
          onClick: (e) => {
            if (e && e.stopPropagation) e.stopPropagation()
            store.setTheme(opt.id)
          },
          title: `${opt.name}（${opt.desc}）`,
          'aria-label': opt.name,
          style: {
            flex: 1,
            height: 22,
            boxSizing: 'border-box',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 4,
            border: isSelected ? '1px solid var(--dsw-alias-brand-primary, #4176e6)' : '1px solid transparent',
            background: isSelected ? 'var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,0.08))' : 'transparent',
            cursor: 'pointer',
            padding: 0,
            transition: 'all .15s ease'
          },
          onMouseEnter: (e) => {
            if (!isSelected) {
              e.currentTarget.style.background = 'var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,0.05))'
            }
          },
          onMouseLeave: (e) => {
            if (!isSelected) {
              e.currentTarget.style.background = 'transparent'
            }
          }
        }, [
          h('div', {
            key: 'dot',
            style: {
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${opt.lightColor} 50%, ${opt.darkColor} 50%)`,
              border: `1.5px solid ${opt.accentColor}`,
              boxShadow: isSelected ? '0 0 3px rgba(0,0,0,0.25)' : 'none',
              transform: isSelected ? 'scale(1.15)' : 'scale(1)',
              transition: 'transform .15s ease',
              flexShrink: 0
            }
          })
        ])
      }))
    }

    function apply(ctx) {
      if (typeof document !== 'undefined') {
        try {
          applyThemeCss(store.theme)
        } catch (e) {}
      }

      ctx.effect(() =>
        ctx.slots.inject('settings.general.item', () =>
          ctx.slots.register(
            { name: 'settings.general.item', id: 'eyecare-theme-row', order: 12 },
            () => h(EyecareSettingsRow)
          )
        )
      )

      ctx.effect(() =>
        ctx.slots.inject('sidebar.footer.action', () =>
          ctx.slots.register(
            { name: 'sidebar.footer.action', id: 'eyecare-quick-toggle', order: 100 },
            (props) => h(QuickToggleFooterAction, props)
          )
        )
      )
    }

    exports.apply = apply
    exports.inject = ['slots']
    return module.exports
  }
})
