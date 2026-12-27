window.__ModuleLoader__.load({
  id: 'dsh-milky-way',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const listeners = new Set()
    let isOpen = false

    function setOpen(next) {
      isOpen = next
      for (const listener of listeners) listener(next)
    }

    function useOpen() {
      const [open, setLocal] = React.useState(isOpen)
      React.useEffect(() => {
        const listener = (next) => setLocal(next)
        listeners.add(listener)
        setLocal(isOpen)
        return () => listeners.delete(listener)
      }, [])
      return open
    }

    const APP_URL = '/dsh-milky-way/app.html'

    const buttonStyle = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      height: '28px',
      padding: '0 10px',
      borderRadius: '999px',
      border: '1px solid var(--dsw-alias-border-l2, rgba(255,255,255,.16))',
      background: 'var(--dsw-alias-bg-l2, rgba(255,255,255,.06))',
      color: 'var(--dsw-alias-label-primary, inherit)',
      font: 'inherit',
      fontSize: '12px',
      lineHeight: '1',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
    }

    function GalaxyIcon() {
      return h('svg', {
        width: 15,
        height: 15,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': true,
        style: { display: 'block', flex: 'none' },
      },
      h('ellipse', { cx: 12, cy: 12, rx: 10, ry: 4.2, stroke: 'currentColor', strokeWidth: 1.5, opacity: .55, transform: 'rotate(-28 12 12)' }),
      h('ellipse', { cx: 12, cy: 12, rx: 6.6, ry: 2.4, stroke: 'currentColor', strokeWidth: 1.5, opacity: .85, transform: 'rotate(-28 12 12)' }),
      h('circle', { cx: 12, cy: 12, r: 1.7, fill: 'currentColor' }))
    }

    function Launcher() {
      return h('button', {
        type: 'button',
        style: buttonStyle,
        title: '打开银河系 3D（遥测、黑洞、地球与航天器）',
        'aria-label': '打开银河系 3D',
        onClick: () => setOpen(true),
      }, h(GalaxyIcon), '银河系 3D')
    }

    function Overlay() {
      const open = useOpen()

      React.useEffect(() => {
        if (!open) return undefined
        const onKey = (event) => {
          if (event.key === 'Escape') setOpen(false)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [open])

      if (!open) return null

      const barButton = {
        height: '28px',
        padding: '0 11px',
        borderRadius: '7px',
        border: '1px solid rgba(125, 211, 252, .26)',
        background: 'rgba(9, 18, 30, .8)',
        color: '#d7ecff',
        font: 'inherit',
        fontSize: '12px',
        cursor: 'pointer',
      }

      return h(React.Fragment, null,
        h('style', null, `
          .dsh-milky-way-overlay {
            position: fixed;
            inset: 0;
            z-index: 2147483000;
            display: flex;
            flex-direction: column;
            background: #03060c;
            color: #d7ecff;
            pointer-events: auto;
            font-family: var(--dsw-font-family, "Segoe UI", "Microsoft YaHei", sans-serif);
          }
          .dsh-milky-way-bar {
            flex: none;
            height: 42px;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 0 14px;
            background: linear-gradient(180deg, rgba(8, 17, 30, .98), rgba(4, 10, 19, .96));
            border-bottom: 1px solid rgba(125, 211, 252, .18);
            box-sizing: border-box;
          }
          .dsh-milky-way-title {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-size: 12px;
            letter-spacing: .14em;
            color: #8dd8ff;
            font-weight: 600;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .dsh-milky-way-spacer { flex: 1; }
          .dsh-milky-way-frame {
            flex: 1;
            width: 100%;
            min-height: 0;
            border: 0;
            display: block;
            background: #000;
          }
        `),
        h('div', { className: 'dsh-milky-way-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': '银河系 3D' },
          h('div', { className: 'dsh-milky-way-bar' },
            h('div', { className: 'dsh-milky-way-title' }, h(GalaxyIcon), '银河系 3D  /  MILKY WAY ATLAS'),
            h('div', { className: 'dsh-milky-way-spacer' }),
            h('button', {
              type: 'button',
              style: barButton,
              onClick: () => window.open(APP_URL, '_blank', 'noopener,noreferrer'),
            }, '新窗口打开'),
            h('button', {
              type: 'button',
              style: barButton,
              autoFocus: true,
              onClick: () => setOpen(false),
            }, '关闭 Esc')),
          h('iframe', {
            className: 'dsh-milky-way-frame',
            src: APP_URL,
            title: '银河系 3D · Milky Way Atlas',
            allow: 'fullscreen',
          })))
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.session.header.utilities', () =>
          ctx.slots.register({
            name: 'conversation.session.header.utilities',
            id: 'dsh-milky-way-open',
            order: 40,
            label: '银河系 3D',
          }, Launcher))

        ctx.slots.inject('shell.overlay', () =>
          ctx.slots.register({
            name: 'shell.overlay',
            id: 'dsh-milky-way-overlay',
            order: 2000,
            label: '银河系 3D',
          }, Overlay))
      },
    }
  },
})
