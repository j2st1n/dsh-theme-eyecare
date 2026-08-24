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

    function EyecareSettingsRow() {
      const [current, setCurrent] = useState(() => {
        try {
          return localStorage.getItem(STORAGE_KEY) || 'default'
        } catch (e) {
          return 'default'
        }
      })

      const handleSelect = (id) => {
        setCurrent(id)
        try {
          localStorage.setItem(STORAGE_KEY, id)
        } catch (e) {}
        applyThemeCss(id)
      }

      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, padding: '16px 0', borderBottom: '1px solid var(--dsw-alias-border-l2)' } }, [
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
        )
      ])
    }

    function apply(ctx) {
      if (typeof document !== 'undefined') {
        try {
          const saved = localStorage.getItem(STORAGE_KEY) || 'default'
          applyThemeCss(saved)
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
    }

    exports.apply = apply
    exports.inject = ['slots']
    return module.exports
  }
})
