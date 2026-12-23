window.__ModuleLoader__.load({
  id: 'dsh-anycolor',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useEffect, useRef, useState } = React

    const NS = 'anycolor'
    const STORAGE_KEY = 'dsh.anycolor.v1'
    const SCHEMES = ['light', 'dark']
    const TOKEN_SOURCE = 'dsh-anycolor'
    const MAX_STOPS = 4
    const MAX_SAVED_THEMES = 50
    const MAX_THEME_NAME = 32

    const STRINGS = {
      zh: {
        trigger: '客户端配色',
        triggerAria: '打开 Dsh-AnyColor 配色',
        title: 'Dsh-AnyColor',
        subtitle: '用多色标渐变和自定义配色改造 Agent 客户端：主背景、侧边栏、面板、文字与强调色。改动即时生效，并保存在此浏览器中。',
        enabledShort: '启用',
        enableAria: '启用自定义配色',
        quickTheme: '快捷切换客户端明暗外观',
        quickLight: '浅色',
        quickDark: '深色',
        close: '关闭',
        done: '完成',
        reset: '恢复默认外观',
        light: '亮色模式',
        dark: '暗色模式',
        schemeTabs: '选择要编辑的配色模式',
        tabHint: '两套配色分别随客户端的亮色/暗色主题生效',
        preview: '实时预览',
        presets: '预设方案',
        presetHint: '点击预设只会应用到当前模式',
        custom: '自定义',
        myThemes: '我的主题',
        themeNamePlaceholder: '输入主题名称',
        saveTheme: '保存主题',
        noSavedThemes: '还没有保存的主题。调好颜色后输入名称并保存。',
        applyTheme: '应用主题',
        deleteTheme: '删除主题',
        confirmDeleteTheme: '再次点击确认删除',
        confirmDelete: '确认',
        resetConfirm: '恢复默认会清除亮/暗两套自定义配色，确定吗？',
        resetConfirmButton: '确认恢复',
        cancel: '取消',
        'preset.aurora': '极光',
        'preset.sunset': '日落',
        'preset.ocean': '海洋',
        'preset.forest': '森林',
        'preset.sakura': '樱花',
        'preset.neon': '暗夜霓虹',
        'preset.graphite': '石墨',
        background: '主背景',
        backgroundDesc: '对话区与主画布。选择“渐变”后，可设置最多 4 个色标与渐变方向。',
        sidebar: '侧边栏',
        sidebarDesc: '左侧导航栏的底色，同样支持多色标渐变。',
        surface: '面板与卡片',
        surfaceDesc: '输入区、卡片和浮层的表面颜色。',
        text: '文字',
        textDesc: '主次文字颜色。更换背景或面板后，可一键匹配高对比文字。',
        textPrimary: '主要文字',
        textSecondary: '次要文字',
        autoText: '按背景匹配',
        accent: '强调色',
        accentDesc: '用于焦点、链接、选中态与高亮。保持纯色以确保可读性。',
        accentLabel: '强调色',
        pickerHint: '关闭调色盘后应用颜色',
        solid: '纯色',
        gradient: '渐变',
        angle: '方向',
        addStop: '添加色标',
        stopName: '色标',
        removeStop: '移除此色标',
        hexLabel: 'HEX 颜色',
        colorLabel: '颜色',
        colorMode: '颜色模式',
        statusOn: '自定义配色已启用，改动实时生效',
        statusOff: '当前使用客户端默认外观',
        previewGreeting: '你好，Agent',
        previewSub: '客户端配色预览',
        previewCard: '面板卡片',
        previewButton: '发送',
      },
      en: {
        trigger: 'Client colors',
        triggerAria: 'Open Dsh-AnyColor color settings',
        title: 'Dsh-AnyColor',
        subtitle: 'Restyle the Agent client with multi-stop gradients and custom colors for the main background, sidebar, panels, text, and accent. Changes apply instantly and are saved in this browser.',
        enabledShort: 'Enabled',
        enableAria: 'Enable custom colors',
        quickTheme: 'Quick client appearance switch',
        quickLight: 'Light',
        quickDark: 'Dark',
        close: 'Close',
        done: 'Done',
        reset: 'Reset appearance',
        light: 'Light mode',
        dark: 'Dark mode',
        schemeTabs: 'Choose which color scheme to edit',
        tabHint: 'Each palette applies to the matching light or dark client theme',
        preview: 'Live preview',
        presets: 'Presets',
        presetHint: 'A preset applies to the current mode only',
        custom: 'Custom',
        myThemes: 'My themes',
        themeNamePlaceholder: 'Theme name',
        saveTheme: 'Save theme',
        noSavedThemes: 'No saved themes yet. Adjust colors, enter a name, and save.',
        applyTheme: 'Apply theme',
        deleteTheme: 'Delete theme',
        confirmDeleteTheme: 'Click again to confirm deletion',
        confirmDelete: 'Confirm',
        resetConfirm: 'Resetting clears both light and dark custom palettes. Continue?',
        resetConfirmButton: 'Reset now',
        cancel: 'Cancel',
        'preset.aurora': 'Aurora',
        'preset.sunset': 'Sunset',
        'preset.ocean': 'Ocean',
        'preset.forest': 'Forest',
        'preset.sakura': 'Sakura',
        'preset.neon': 'Neon night',
        'preset.graphite': 'Graphite',
        background: 'Main background',
        backgroundDesc: 'Conversation area and main canvas. Choose Gradient to set up to four color stops and a direction.',
        sidebar: 'Sidebar',
        sidebarDesc: 'Background of the left navigation column, with multi-stop gradients too.',
        surface: 'Panels and cards',
        surfaceDesc: 'Surface color for inputs, cards, and floating panels.',
        text: 'Text',
        textDesc: 'Primary and secondary text colors. After changing the background or panels, match high-contrast text in one click.',
        textPrimary: 'Primary text',
        textSecondary: 'Secondary text',
        autoText: 'Match to background',
        accent: 'Accent',
        accentDesc: 'Used for focus, links, selections, and highlights. Kept solid for readability.',
        accentLabel: 'Accent color',
        pickerHint: 'Applies the color when the picker closes',
        solid: 'Solid',
        gradient: 'Gradient',
        angle: 'Direction',
        addStop: 'Add stop',
        stopName: 'Stop',
        removeStop: 'Remove this stop',
        hexLabel: 'HEX color',
        colorLabel: 'Color',
        colorMode: 'Color mode',
        statusOn: 'Custom colors are on and update live',
        statusOff: 'Using the default client appearance',
        previewGreeting: 'Hello, Agent',
        previewSub: 'Client color preview',
        previewCard: 'Panel card',
        previewButton: 'Send',
      },
    }

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value))
    }

    function normalizeHex(value) {
      if (typeof value !== 'string') return null
      let candidate = value.trim()
      if (candidate === '') return null
      if (candidate[0] !== '#') candidate = '#' + candidate
      if (/^#[0-9a-fA-F]{3}$/.test(candidate)) {
        candidate = '#' + candidate.slice(1).split('').map(character => character + character).join('')
      }
      return /^#[0-9a-fA-F]{6}$/.test(candidate) ? candidate.toLowerCase() : null
    }

    function clone(value) {
      return JSON.parse(JSON.stringify(value))
    }

    function solid(color) {
      const normalized = normalizeHex(color) || '#000000'
      return { type: 'solid', stops: [normalized, normalized], angle: 135 }
    }

    function gradient(angle, ...stops) {
      const normalized = stops.map(stop => normalizeHex(stop) || '#000000')
      return { type: 'gradient', stops: normalized, angle }
    }

    function palette(bg, sidebar, surface, accent, textPrimary, textSecondary) {
      return {
        bg,
        sidebar,
        surface: normalizeHex(surface) || '#ffffff',
        accent: normalizeHex(accent) || '#000000',
        textPrimary: normalizeHex(textPrimary) || '#111827',
        textSecondary: normalizeHex(textSecondary) || '#4b5563',
      }
    }

    const PRESETS = [
      {
        id: 'aurora',
        schemes: {
          light: palette(
            gradient(135, '#e9f7ff', '#eafff5', '#f5eaff'),
            gradient(180, '#eef8fd', '#e4f0fb'),
            '#ffffff', '#0b7a70', '#082a2a', '#3d5f5c',
          ),
          dark: palette(
            gradient(135, '#071a2b', '#0b3038', '#1a1740'),
            gradient(180, '#07131f', '#0c2630'),
            '#10242e', '#5eead4', '#effcf8', '#9fc4c4',
          ),
        },
      },
      {
        id: 'sunset',
        schemes: {
          light: palette(
            gradient(135, '#fff2e6', '#ffe3ec', '#f3e8ff'),
            solid('#fff7f0'),
            '#ffffff', '#c2411f', '#3b1b24', '#7a4b57',
          ),
          dark: palette(
            gradient(140, '#2b1236', '#5a1f3d', '#8a3b2f'),
            gradient(180, '#1e0f2b', '#35142f'),
            '#3a1b36', '#ff9366', '#fff2e8', '#e0b8aa',
          ),
        },
      },
      {
        id: 'ocean',
        schemes: {
          light: palette(
            gradient(135, '#e0f2fe', '#eef6ff', '#e8fbf7'),
            solid('#e8f4fb'),
            '#ffffff', '#0369a1', '#082f49', '#3d5a70',
          ),
          dark: palette(
            gradient(135, '#021a2e', '#03395a', '#075985'),
            gradient(180, '#021626', '#042c43'),
            '#0b324a', '#38bdf8', '#e6f7ff', '#9ec9e0',
          ),
        },
      },
      {
        id: 'forest',
        schemes: {
          light: palette(
            gradient(135, '#eef9ef', '#f7fbf1', '#e8f5f7'),
            solid('#eff7ef'),
            '#ffffff', '#237a42', '#0c2a18', '#446451',
          ),
          dark: palette(
            gradient(135, '#0b1f16', '#143726', '#1f4d33'),
            gradient(180, '#081810', '#10291c'),
            '#173a27', '#7ddc8f', '#effaf2', '#a9c9b0',
          ),
        },
      },
      {
        id: 'sakura',
        schemes: {
          light: palette(
            gradient(135, '#fff1f7', '#ffe4ef', '#f8e8ff'),
            solid('#fff4f9'),
            '#ffffff', '#c11d6b', '#3d1228', '#7a4963',
          ),
          dark: palette(
            gradient(135, '#2a1622', '#442033', '#5a2a4a'),
            gradient(180, '#1f1019', '#35192a'),
            '#3a1e30', '#ff8fb3', '#fff0f6', '#e7b9cd',
          ),
        },
      },
      {
        id: 'neon',
        schemes: {
          light: palette(
            gradient(135, '#f5f0ff', '#eef2ff', '#fdf0ff'),
            solid('#f6f2ff'),
            '#ffffff', '#6d28d9', '#1e1035', '#544477',
          ),
          dark: palette(
            gradient(135, '#08080f', '#14122a', '#1f0f31'),
            gradient(180, '#06060c', '#0f0c22'),
            '#15132c', '#c084fc', '#f4f0ff', '#b9aede',
          ),
        },
      },
      {
        id: 'graphite',
        schemes: {
          light: palette(
            gradient(135, '#fafafa', '#f2f4f7', '#eef1f6'),
            solid('#f5f6f8'),
            '#ffffff', '#2563eb', '#111827', '#4b5563',
          ),
          dark: palette(
            gradient(135, '#111214', '#181a1f', '#1f2229'),
            gradient(180, '#0d0e10', '#15171b'),
            '#1c1f25', '#60a5fa', '#f3f4f6', '#a7afbd',
          ),
        },
      },
    ]

    const DEFAULT_PRESET = PRESETS[0]

    function paint(spec) {
      if (!spec || spec.type !== 'gradient' || spec.stops.length < 2) {
        return (spec && spec.stops && spec.stops[0]) || '#000000'
      }
      const stops = spec.stops.map((stop, index) => {
        const position = Math.round((index / (spec.stops.length - 1)) * 100)
        return stop + ' ' + position + '%'
      }).join(', ')
      return 'linear-gradient(' + spec.angle + 'deg, ' + stops + ')'
    }

    function hexToRgb(hex) {
      const value = parseInt(hex.slice(1), 16)
      return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
    }

    function relativeLuminance(hex) {
      const channels = hexToRgb(hex).map(channel => {
        const value = channel / 255
        return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4)
      })
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
    }

    function contrastRatio(a, b) {
      const first = relativeLuminance(a)
      const second = relativeLuminance(b)
      return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05)
    }

    function bestInk(hex) {
      return contrastRatio(hex, '#ffffff') >= contrastRatio(hex, '#10131a') ? '#ffffff' : '#10131a'
    }

    function automaticText(spec) {
      const backgrounds = spec.bg.stops.concat([spec.surface])
      const candidates = [
        { textPrimary: '#f8fafc', textSecondary: '#b6c0d0' },
        { textPrimary: '#111827', textSecondary: '#4b5563' },
      ]
      const ranked = candidates.map(candidate => {
        const contrasts = []
        for (const background of backgrounds) {
          contrasts.push(contrastRatio(background, candidate.textPrimary))
          contrasts.push(contrastRatio(background, candidate.textSecondary))
        }
        return {
          candidate,
          min: Math.min.apply(null, contrasts),
          average: contrasts.reduce((sum, value) => sum + value, 0) / contrasts.length,
        }
      }).sort((a, b) => b.min - a.min || b.average - a.average)
      return ranked[0].candidate
    }

    function sanitizePaint(raw, fallback) {
      const source = raw && typeof raw === 'object' ? raw : {}
      let stops = Array.isArray(source.stops) ? source.stops.map(normalizeHex).filter(Boolean).slice(0, MAX_STOPS) : []
      if (stops.length === 0) stops = fallback.stops.slice()
      if (stops.length === 1) stops = [stops[0], stops[0]]
      const numericAngle = Number(source.angle)
      const angle = Number.isFinite(numericAngle) ? clamp(Math.round(numericAngle), 0, 360) : fallback.angle
      const type = source.type === 'gradient' ? 'gradient' : (source.type === 'solid' ? 'solid' : fallback.type)
      return { type, stops, angle }
    }

    function sanitizePalette(raw, fallback) {
      const source = raw && typeof raw === 'object' ? raw : {}
      return {
        bg: sanitizePaint(source.bg, fallback.bg),
        sidebar: sanitizePaint(source.sidebar, fallback.sidebar),
        surface: normalizeHex(source.surface) || fallback.surface,
        accent: normalizeHex(source.accent) || fallback.accent,
        textPrimary: normalizeHex(source.textPrimary) || fallback.textPrimary,
        textSecondary: normalizeHex(source.textSecondary) || fallback.textSecondary,
      }
    }

    function sanitizePresetId(value, fallback) {
      if (value === 'custom') return 'custom'
      return PRESETS.some(preset => preset.id === value) ? value : fallback
    }

    function presetBase(presetId) {
      return presetId === 'custom' ? DEFAULT_PRESET : PRESETS.find(preset => preset.id === presetId)
    }

    function createThemeId() {
      return 'theme-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8)
    }

    function sanitizeSavedThemes(raw) {
      if (!Array.isArray(raw)) return []
      const seenIds = new Set()
      const themes = []
      for (let index = 0; index < raw.length && themes.length < MAX_SAVED_THEMES; index++) {
        const item = raw[index]
        if (!item || typeof item !== 'object') continue
        const name = typeof item.name === 'string' ? item.name.trim().slice(0, MAX_THEME_NAME) : ''
        if (!name) continue
        const baseId = typeof item.id === 'string' && item.id.trim() ? item.id.trim().slice(0, 64) : 'theme-' + index
        let id = baseId
        let suffix = 1
        while (seenIds.has(id)) {
          suffix += 1
          id = baseId + '-' + suffix
        }
        seenIds.add(id)
        themes.push({
          id,
          name,
          schemes: {
            light: sanitizePalette(item.schemes && item.schemes.light, DEFAULT_PRESET.schemes.light),
            dark: sanitizePalette(item.schemes && item.schemes.dark, DEFAULT_PRESET.schemes.dark),
          },
        })
      }
      return themes
    }

    function sanitizeState(raw) {
      const legacyPreset = sanitizePresetId(raw && raw.preset, DEFAULT_PRESET.id)
      const storedPresets = raw && raw.presets && typeof raw.presets === 'object' ? raw.presets : {}
      const lightPreset = sanitizePresetId(storedPresets.light, legacyPreset)
      const darkPreset = sanitizePresetId(storedPresets.dark, legacyPreset)
      return {
        version: 1,
        enabled: raw ? raw.enabled === true : false,
        presets: { light: lightPreset, dark: darkPreset },
        schemes: {
          light: sanitizePalette(raw && raw.schemes ? raw.schemes.light : undefined, presetBase(lightPreset).schemes.light),
          dark: sanitizePalette(raw && raw.schemes ? raw.schemes.dark : undefined, presetBase(darkPreset).schemes.dark),
        },
        savedThemes: sanitizeSavedThemes(raw && raw.savedThemes),
        open: false,
        editing: 'dark',
      }
    }

    function loadState() {
      let raw = null
      try {
        raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null')
      } catch (error) {
        raw = null
      }
      return sanitizeState(raw)
    }

    function saveState(state) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
          version: 1,
          enabled: state.enabled,
          presets: state.presets,
          schemes: state.schemes,
          savedThemes: state.savedThemes,
        }))
      } catch (error) {
        // Storage can be unavailable in privacy modes; colors still work for this page.
      }
    }

    function createStore(initial) {
      let state = initial
      const listeners = new Set()
      return {
        get() { return state },
        subscribe(listener) {
          listeners.add(listener)
          return function unsubscribe() { listeners.delete(listener) }
        },
        update(updater) {
          const next = typeof updater === 'function' ? updater(state) : updater
          if (next === state) return
          state = next
          saveState(state)
          for (const listener of Array.from(listeners)) listener()
        },
      }
    }

    function useStore(store) {
      const [state, setState] = useState(function read() { return store.get() })
      useEffect(function subscribeToStore() {
        return store.subscribe(function publish() { setState(store.get()) })
      }, [store])
      return state
    }

    function buildTokens(schemes) {
      const tokens = {}
      const set = (name, pick) => {
        tokens[name] = { light: pick(schemes.light), dark: pick(schemes.dark) }
      }

      set('--dsw-alias-bg-base', p => paint(p.bg))
      set('--dsw-specific-sidebar-fill', p => paint(p.sidebar))
      for (const token of [
        '--dsw-alias-bg-layer-1',
        '--dsw-alias-bg-layer-2',
        '--dsw-alias-bg-layer-3',
        '--dsw-alias-bg-overlay',
      ]) {
        set(token, p => p.surface)
      }

      for (const token of [
        '--dsw-alias-label-primary',
        '--dsw-alias-label-primary-dimmed',
        '--dsw-alias-label-primary-bluish',
      ]) {
        set(token, p => p.textPrimary)
      }
      for (const token of [
        '--dsw-alias-label-secondary',
        '--dsw-alias-label-tertiary',
        '--dsw-alias-label-caption',
        '--dsw-alias-label-dimmed',
      ]) {
        set(token, p => p.textSecondary)
      }

      set('--dsw-alias-border-l1', p => 'color-mix(in srgb, ' + p.textSecondary + ' 12%, transparent)')
      set('--dsw-alias-border-l2', p => 'color-mix(in srgb, ' + p.textSecondary + ' 20%, transparent)')
      set('--dsw-alias-border-l3', p => 'color-mix(in srgb, ' + p.textSecondary + ' 26%, transparent)')
      set('--dsw-alias-border-l4', p => 'color-mix(in srgb, ' + p.textSecondary + ' 32%, transparent)')
      set('--dsw-alias-border-selected', p => p.accent)

      set('--dsw-alias-card-fill', p => p.surface)
      set('--dsw-alias-card-fill-hover', p => 'color-mix(in srgb, ' + p.surface + ' 88%, ' + p.accent + ')')
      set('--dsw-alias-card-tile-fill', p => 'color-mix(in srgb, ' + p.surface + ' 72%, transparent)')
      set('--dsw-alias-bg-skeleton', p => 'color-mix(in srgb, ' + p.textSecondary + ' 14%, transparent)')

      set('--dsw-alias-markdown-code-block', p => 'color-mix(in srgb, ' + p.surface + ' 88%, ' + p.textSecondary + ')')
      set('--dsw-alias-markdown-code-block-banner', p => 'color-mix(in srgb, ' + p.surface + ' 82%, ' + p.textSecondary + ')')
      set('--dsw-alias-markdown-inline-code', p => 'color-mix(in srgb, ' + p.surface + ' 86%, ' + p.textSecondary + ')')

      set('--dsw-alias-brand-primary-new-colorprimary-new-color', p => p.accent)
      set('--dsw-alias-state-business-primary', p => p.accent)
      set('--dsw-alias-state-business-tertiary', p => 'color-mix(in srgb, ' + p.accent + ' 16%, transparent)')
      set('--dsw-alias-link', p => p.accent)
      set('--dsw-alias-trajectory-accent', p => p.accent)
      return tokens
    }

    function PaletteIcon({ size }) {
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      },
      h('path', { d: 'M12 3a9 9 0 1 0 0 18h1.2a1.8 1.8 0 0 0 1.35-3.0 1.8 1.8 0 0 1 1.35-3.0H17a4 4 0 0 0 4-4A8.8 8.8 0 0 0 12 3Z' }),
      h('circle', { cx: 7.5, cy: 10, r: 1, fill: 'currentColor', stroke: 'none' }),
      h('circle', { cx: 10.5, cy: 6.8, r: 1, fill: 'currentColor', stroke: 'none' }),
      h('circle', { cx: 15, cy: 7.2, r: 1, fill: 'currentColor', stroke: 'none' }),
      h('circle', { cx: 17.2, cy: 10.2, r: 1, fill: 'currentColor', stroke: 'none' }))
    }

    function CloseIcon() {
      return h('svg', {
        viewBox: '0 0 20 20', width: 16, height: 16, fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.6, strokeLinecap: 'round', 'aria-hidden': true,
      }, h('path', { d: 'M5 5l10 10M15 5L5 15' }))
    }

    function SunIcon() {
      return h('svg', {
        viewBox: '0 0 20 20', width: 14, height: 14, fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.5, strokeLinecap: 'round', 'aria-hidden': true,
      },
      h('circle', { cx: 10, cy: 10, r: 3.1 }),
      h('path', { d: 'M10 2.4v2.2M10 15.4v2.2M2.4 10h2.2M15.4 10h2.2M4.6 4.6l1.6 1.6M13.8 13.8l1.6 1.6M15.4 4.6l-1.6 1.6M6.2 13.8l-1.6 1.6' }))
    }

    function MoonIcon() {
      return h('svg', {
        viewBox: '0 0 20 20', width: 14, height: 14, fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      }, h('path', { d: 'M16.2 12.4A7 7 0 0 1 7.6 3.8 7 7 0 1 0 16.2 12.4Z' }))
    }

    function selectClientScheme(snapshot) {
      return snapshot.active.colorScheme === 'light' ? 'light' : 'dark'
    }

    function useNativeCommit(ref, handler) {
      const handlerRef = useRef(handler)
      handlerRef.current = handler
      useEffect(function subscribeNativeChange() {
        const input = ref.current
        if (!input) return undefined
        const listener = event => handlerRef.current(event)
        input.addEventListener('change', listener)
        return () => input.removeEventListener('change', listener)
      }, [ref])
    }

    function useInputValue(ref, value) {
      useEffect(function syncInputValue() {
        const input = ref.current
        if (input && input.value !== String(value)) input.value = String(value)
      }, [ref, value])
    }

    function ColorField({ value, onChange, label, t }) {
      const [draft, setDraft] = useState(value)
      const colorRef = useRef(null)
      useEffect(function syncDraft() { setDraft(value) }, [value])
      useInputValue(colorRef, value)
      useNativeCommit(colorRef, event => {
        const next = normalizeHex(event.target.value)
        if (next && next !== value) onChange(next)
      })

      const commit = () => {
        const normalized = normalizeHex(draft)
        if (normalized) {
          if (normalized !== value) onChange(normalized)
          setDraft(normalized)
        } else {
          setDraft(value)
        }
      }

      return h('span', { className: 'anycolor-color' },
        h('input', {
          type: 'color', className: 'anycolor-color-picker', ref: colorRef, defaultValue: value,
          title: t('pickerHint'),
          'aria-label': label + ' · ' + t('colorLabel'),
        }),
        h('input', {
          type: 'text', className: 'anycolor-hex', value: draft, maxLength: 7,
          spellCheck: false, autoComplete: 'off',
          'aria-label': label + ' · ' + t('hexLabel'),
          onChange: event => {
            setDraft(event.target.value)
          },
          onBlur: commit,
          onKeyDown: event => {
            if (event.key === 'Enter') {
              event.preventDefault()
              commit()
              event.currentTarget.blur()
            }
          },
        }))
    }

    function PaintEditor({ title, description, value, onChange, t, idSuffix }) {
      const addStopRef = useRef(null)
      const angleRef = useRef(null)
      useInputValue(angleRef, value.angle)
      useNativeCommit(angleRef, event => {
        const next = Number(event.target.value)
        if (Number.isFinite(next)) onChange({ ...value, angle: clamp(Math.round(next), 0, 360) })
      })
      const isGradient = value.type === 'gradient'
      const setType = type => {
        if (type === value.type) return
        if (type === 'gradient') {
          const stops = value.stops.length >= 2 ? value.stops : [value.stops[0], value.stops[0]]
          onChange({ ...value, type: 'gradient', stops })
        } else {
          onChange({ ...value, type: 'solid' })
        }
      }
      const setStop = (index, color) => {
        onChange({ ...value, stops: value.stops.map((stop, at) => at === index ? color : stop) })
      }
      const addStop = () => {
        if (value.stops.length >= MAX_STOPS) return
        onChange({ ...value, stops: [...value.stops, value.stops[value.stops.length - 1]] })
      }
      const removeStop = index => {
        if (value.stops.length <= 2) return
        onChange({ ...value, stops: value.stops.filter((_, at) => at !== index) })
        window.requestAnimationFrame(function restoreFocus() {
          if (addStopRef.current) addStopRef.current.focus()
        })
      }
      const angleId = 'anycolor-angle-' + idSuffix

      return h('section', { className: 'anycolor-sec' },
        h('div', { className: 'anycolor-sec-head' },
          h('div', { className: 'anycolor-sec-copy' },
            h('h3', { className: 'anycolor-sec-title' }, title),
            h('p', { className: 'anycolor-sec-desc' }, description)),
          h('div', { className: 'anycolor-seg', role: 'group', 'aria-label': t('colorMode') },
            h('button', { type: 'button', 'aria-pressed': !isGradient, onClick: () => setType('solid') }, t('solid')),
            h('button', { type: 'button', 'aria-pressed': isGradient, onClick: () => setType('gradient') }, t('gradient')))),
        isGradient && h('div', {
          className: 'anycolor-gradient-bar', 'aria-hidden': true,
          style: { background: paint(value) },
        }),
        h('div', { className: 'anycolor-stops' },
          isGradient
            ? value.stops.map((stop, index) => h('div', { className: 'anycolor-stop', key: index },
              h(ColorField, { value: stop, label: t('stopName') + ' ' + (index + 1), onChange: color => setStop(index, color), t }),
              value.stops.length > 2 && h('button', {
                type: 'button', className: 'anycolor-stop-remove',
                'aria-label': t('removeStop') + ' ' + (index + 1), title: t('removeStop'),
                onClick: () => removeStop(index),
              }, h('span', { 'aria-hidden': true }, '×'))))
            : h(ColorField, {
              value: value.stops[0], label: title, t,
              onChange: color => onChange({ ...value, stops: value.stops.map((stop, index) => index === 0 ? color : stop) }),
            }),
          isGradient && value.stops.length < MAX_STOPS && h('button', {
            type: 'button', className: 'anycolor-add-stop', ref: addStopRef, onClick: addStop,
          }, '+ ' + t('addStop'))),
        isGradient && h('div', { className: 'anycolor-angle' },
          h('label', { className: 'anycolor-angle-label', htmlFor: angleId }, t('angle')),
          h('input', {
            id: angleId, ref: angleRef, className: 'anycolor-angle-range', type: 'range', min: 0, max: 360, step: 5,
            defaultValue: value.angle,
          }),
          h('input', {
            className: 'anycolor-angle-num', type: 'number', min: 0, max: 360, step: 5, value: value.angle,
            'aria-label': t('angle'),
            onChange: event => {
              const next = Number(event.target.value)
              if (Number.isFinite(next)) onChange({ ...value, angle: clamp(Math.round(next), 0, 360) })
            },
          }),
          h('span', { className: 'anycolor-angle-unit', 'aria-hidden': true }, '°')))
    }

    function PreviewCard({ palette: current, t }) {
      return h('div', { className: 'anycolor-preview', style: { background: paint(current.bg) } },
        h('div', { className: 'anycolor-preview-side', style: { background: paint(current.sidebar) } },
          h('div', { className: 'anycolor-preview-brand', style: { color: current.textPrimary } },
            h('span', { className: 'anycolor-preview-mark', style: { background: current.accent } }),
            t('trigger')),
          h('span', { className: 'anycolor-preview-line', style: { background: 'color-mix(in srgb, ' + current.textPrimary + ' 22%, transparent)', width: '84%' } }),
          h('span', { className: 'anycolor-preview-line', style: { background: 'color-mix(in srgb, ' + current.textPrimary + ' 22%, transparent)', width: '62%' } }),
          h('span', { className: 'anycolor-preview-line', style: { background: 'color-mix(in srgb, ' + current.textPrimary + ' 22%, transparent)', width: '72%' } })),
        h('div', { className: 'anycolor-preview-main' },
          h('div', { className: 'anycolor-preview-title', style: { color: current.textPrimary } }, t('previewGreeting')),
          h('div', { className: 'anycolor-preview-sub', style: { color: current.textSecondary } }, t('previewSub')),
          h('div', {
            className: 'anycolor-preview-card',
            style: {
              background: current.surface,
              borderColor: 'color-mix(in srgb, ' + current.textSecondary + ' 26%, transparent)',
              color: current.textPrimary,
            },
          },
          h('div', { className: 'anycolor-preview-card-title', style: { color: current.textSecondary } }, t('previewCard')),
          h('span', { className: 'anycolor-preview-line', style: { background: 'color-mix(in srgb, ' + current.textPrimary + ' 22%, transparent)', width: '88%' } }),
          h('span', { className: 'anycolor-preview-line', style: { background: 'color-mix(in srgb, ' + current.textPrimary + ' 22%, transparent)', width: '58%' } }),
          h('span', { className: 'anycolor-preview-pill', style: { background: current.accent, color: bestInk(current.accent) } }, t('previewButton')))))
    }

    function PresetSwatch({ palette: current }) {
      return h('span', { className: 'anycolor-preset-swatch', style: { background: paint(current.bg) } },
        h('span', { className: 'anycolor-preset-swatch-side', style: { background: paint(current.sidebar) } }),
        h('span', {
          className: 'anycolor-preset-swatch-card',
          style: { background: current.surface, borderColor: 'color-mix(in srgb, ' + current.textSecondary + ' 26%, transparent)' },
        }),
        h('span', { className: 'anycolor-preset-swatch-dot', style: { background: current.accent, boxShadow: '0 0 0 2px ' + bestInk(current.accent) } }))
    }

    function ColorTrigger({ wide, store, t, openPanel }) {
      const state = useStore(store)
      const current = state.schemes[state.editing] || state.schemes.dark
      return h('button', {
        type: 'button',
        className: 'anycolor-trigger' + (wide ? '' : ' anycolor-trigger-rail'),
        'aria-label': t('triggerAria'),
        title: t('triggerAria'),
        'aria-haspopup': 'dialog',
        'aria-expanded': state.open ? 'true' : 'false',
        'data-anycolor-trigger': '',
        onClick: openPanel,
      },
      h(PaletteIcon, { size: wide ? 16 : 18 }),
      wide && h('span', { className: 'anycolor-trigger-label' }, t('trigger')),
      wide && h('span', {
        className: 'anycolor-trigger-dot',
        'aria-hidden': true,
        style: { background: current.accent, opacity: state.enabled ? 1 : 0.45 },
      }))
    }

    function ColorOverlay(props) {
      const { store, t, closePanel, useDocumentPortal, useTheme } = props
      const {
        setEditing, setEnabled, setHostTheme, applyPreset, updatePaint, updateColor, autoText, resetAll,
        saveTheme, applySavedTheme, deleteSavedTheme,
      } = props
      const state = useStore(store)
      const open = state.open
      const clientScheme = useTheme(selectClientScheme)
      const Portal = typeof useDocumentPortal === 'function' ? useDocumentPortal() : null
      const [resetPending, setResetPending] = useState(false)
      const [themeName, setThemeName] = useState('')
      const [pendingDeleteId, setPendingDeleteId] = useState(null)
      const dialogRef = useRef(null)
      const restoreFocusRef = useRef(null)
      const scheme = state.editing === 'light' ? 'light' : 'dark'
      const current = state.schemes[scheme]
      const selectedPreset = state.presets[scheme] || 'custom'
      const savedThemes = state.savedThemes || []

      useEffect(function clearTransientUi() {
        if (!open) {
          setResetPending(false)
          setPendingDeleteId(null)
          setThemeName('')
        }
      }, [open])

      useEffect(function manageDialog() {
        if (!open) return undefined
        restoreFocusRef.current = document.activeElement
        const onKeyDown = event => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            closePanel()
            return
          }
          if (event.key !== 'Tab') return
          const dialog = dialogRef.current
          if (!dialog) return
          const focusable = Array.from(dialog.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          )).filter(element => element.offsetParent !== null)
          if (focusable.length === 0) {
            event.preventDefault()
            dialog.focus()
            return
          }
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          const active = document.activeElement
          if (!dialog.contains(active)) {
            event.preventDefault()
            ;(event.shiftKey ? last : first).focus()
          } else if (event.shiftKey && (active === first || active === dialog)) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && active === last) {
            event.preventDefault()
            first.focus()
          }
        }
        document.addEventListener('keydown', onKeyDown, true)
        const frame = window.requestAnimationFrame(() => {
          const target = dialogRef.current && dialogRef.current.querySelector('[data-anycolor-autofocus]')
          if (target) target.focus()
        })
        return () => {
          document.removeEventListener('keydown', onKeyDown, true)
          window.cancelAnimationFrame(frame)
          const previous = restoreFocusRef.current
          if (previous && typeof previous.focus === 'function') previous.focus()
        }
      }, [open, closePanel])

      const saveCurrentTheme = () => {
        const name = themeName.trim()
        if (!name) return
        saveTheme(name)
        setThemeName('')
        setPendingDeleteId(null)
      }

      return h(React.Fragment, null,
        h('style', { 'data-anycolor-style': '' }, STYLES),
        open && h(Portal || React.Fragment, null, h('div', {
          className: 'anycolor-backdrop',
          onMouseDown: event => {
            if (event.target === event.currentTarget || event.target.getAttribute('data-anycolor-mask') !== null) closePanel()
          },
        },
        h('div', { className: 'anycolor-mask', 'data-anycolor-mask': '' }),
        h('div', {
          className: 'anycolor-modal', role: 'dialog', 'aria-modal': 'true',
          'aria-labelledby': 'anycolor-title', tabIndex: -1, ref: dialogRef,
        },
        h('header', { className: 'anycolor-head' },
          h('div', { className: 'anycolor-head-main' },
            h('div', { className: 'anycolor-logo' }, h(PaletteIcon, { size: 20 })),
            h('div', { className: 'anycolor-head-copy' },
              h('h2', { className: 'anycolor-title', id: 'anycolor-title' }, t('title')),
              h('p', { className: 'anycolor-subtitle' }, t('subtitle')))),
          h('div', { className: 'anycolor-head-actions' },
            h('div', { className: 'anycolor-quick-theme', role: 'group', 'aria-label': t('quickTheme') },
              h('button', {
                type: 'button', 'aria-pressed': clientScheme === 'light' ? 'true' : 'false',
                title: t('quickLight'), onClick: () => setHostTheme('light'),
              }, h(SunIcon), t('quickLight')),
              h('button', {
                type: 'button', 'aria-pressed': clientScheme === 'dark' ? 'true' : 'false',
                title: t('quickDark'), onClick: () => setHostTheme('dark'),
              }, h(MoonIcon), t('quickDark'))),
            h('div', { className: 'anycolor-switch-wrap' },
              h('span', null, t('enabledShort')),
              h('button', {
                type: 'button', role: 'switch', className: 'anycolor-switch',
                'aria-checked': state.enabled ? 'true' : 'false', 'aria-label': t('enableAria'),
                'data-anycolor-autofocus': '',
                onClick: () => setEnabled(!state.enabled),
              })),
            h('button', {
              type: 'button', className: 'anycolor-close', 'aria-label': t('close'), title: t('close'),
              onClick: closePanel,
            }, h(CloseIcon)))),
        h('div', { className: 'anycolor-tabs', role: 'group', 'aria-label': t('schemeTabs') },
          SCHEMES.map(item => h('button', {
            key: item, type: 'button', className: 'anycolor-tab',
            'aria-pressed': scheme === item ? 'true' : 'false',
            onClick: () => setEditing(item),
          }, t(item))),
          h('span', { className: 'anycolor-tab-hint' }, t('tabHint'))),
        h('div', { className: 'anycolor-body' },
          h('aside', { className: 'anycolor-side' },
            h('section', { className: 'anycolor-side-sec' },
              h('h3', { className: 'anycolor-side-title' }, t('preview')),
              h(PreviewCard, { palette: current, t })),
            h('section', { className: 'anycolor-side-sec' },
              h('div', { className: 'anycolor-side-head' },
                h('h3', { className: 'anycolor-side-title' }, t('presets')),
                selectedPreset === 'custom' && h('span', { className: 'anycolor-custom-badge' }, t('custom'))),
              h('p', { className: 'anycolor-side-note' }, t('presetHint')),
              h('div', { className: 'anycolor-presets' },
                PRESETS.map(preset => {
                  const selected = selectedPreset === preset.id
                  return h('button', {
                    key: preset.id, type: 'button', className: 'anycolor-preset',
                    'data-selected': selected ? 'true' : 'false', 'aria-pressed': selected ? 'true' : 'false',
                    title: t('preset.' + preset.id), onClick: () => applyPreset(preset.id),
                  },
                  h(PresetSwatch, { palette: preset.schemes[scheme] }),
                  h('span', { className: 'anycolor-preset-name' }, t('preset.' + preset.id)))
                }))),
            h('section', { className: 'anycolor-side-sec anycolor-saved-sec' },
              h('div', { className: 'anycolor-side-head' },
                h('h3', { className: 'anycolor-side-title' }, t('myThemes')),
                h('span', { className: 'anycolor-custom-badge' }, String(savedThemes.length))),
              h('div', { className: 'anycolor-save-form' },
                h('input', {
                  type: 'text', className: 'anycolor-theme-name', value: themeName,
                  maxLength: MAX_THEME_NAME, placeholder: t('themeNamePlaceholder'),
                  'aria-label': t('themeNamePlaceholder'),
                  onChange: event => setThemeName(event.target.value),
                  onKeyDown: event => {
                    if (event.key === 'Enter') {
                      event.preventDefault()
                      saveCurrentTheme()
                    }
                  },
                }),
                h('button', {
                  type: 'button', className: 'anycolor-btn anycolor-save-btn',
                  disabled: themeName.trim().length === 0,
                  onClick: saveCurrentTheme,
                }, t('saveTheme'))),
              savedThemes.length === 0
                ? h('p', { className: 'anycolor-side-note anycolor-saved-empty' }, t('noSavedThemes'))
                : h('div', { className: 'anycolor-saved-grid' },
                  savedThemes.map(saved => h('div', { className: 'anycolor-saved-card', key: saved.id },
                    h('button', {
                      type: 'button', className: 'anycolor-saved-apply',
                      title: t('applyTheme'), 'aria-label': t('applyTheme') + ': ' + saved.name,
                      onClick: () => { applySavedTheme(saved.id); setPendingDeleteId(null) },
                    },
                    h(PresetSwatch, { palette: saved.schemes[scheme] }),
                    h('span', { className: 'anycolor-saved-name' }, saved.name)),
                    h('button', {
                      type: 'button',
                      className: 'anycolor-saved-delete' + (pendingDeleteId === saved.id ? ' anycolor-saved-delete-confirm' : ''),
                      title: pendingDeleteId === saved.id ? t('confirmDeleteTheme') : t('deleteTheme'),
                      'aria-label': (pendingDeleteId === saved.id ? t('confirmDeleteTheme') : t('deleteTheme')) + ': ' + saved.name,
                      onClick: () => {
                        if (pendingDeleteId === saved.id) {
                          deleteSavedTheme(saved.id)
                          setPendingDeleteId(null)
                        } else {
                          setPendingDeleteId(saved.id)
                        }
                      },
                    }, pendingDeleteId === saved.id ? t('confirmDelete') : '×')))))),
          h('main', { className: 'anycolor-main' },
            h(PaintEditor, {
              title: t('background'), description: t('backgroundDesc'), value: current.bg,
              onChange: value => updatePaint(scheme, 'bg', value), t, idSuffix: 'bg',
            }),
            h(PaintEditor, {
              title: t('sidebar'), description: t('sidebarDesc'), value: current.sidebar,
              onChange: value => updatePaint(scheme, 'sidebar', value), t, idSuffix: 'sidebar',
            }),
            h('section', { className: 'anycolor-sec' },
              h('div', { className: 'anycolor-sec-head' },
                h('div', { className: 'anycolor-sec-copy' },
                  h('h3', { className: 'anycolor-sec-title' }, t('surface')),
                  h('p', { className: 'anycolor-sec-desc' }, t('surfaceDesc')))),
              h(ColorField, {
                value: current.surface, label: t('surface'), t,
                onChange: value => updateColor(scheme, 'surface', value),
              })),
            h('section', { className: 'anycolor-sec' },
              h('div', { className: 'anycolor-sec-head' },
                h('div', { className: 'anycolor-sec-copy' },
                  h('h3', { className: 'anycolor-sec-title' }, t('text')),
                  h('p', { className: 'anycolor-sec-desc' }, t('textDesc'))),
                h('button', {
                  type: 'button', className: 'anycolor-link-btn', onClick: () => autoText(scheme),
                }, t('autoText'))),
              h('div', { className: 'anycolor-text-grid' },
                h('div', { className: 'anycolor-field' },
                  h('span', null, t('textPrimary')),
                  h(ColorField, {
                    value: current.textPrimary, label: t('textPrimary'), t,
                    onChange: value => updateColor(scheme, 'textPrimary', value),
                  })),
                h('div', { className: 'anycolor-field' },
                  h('span', null, t('textSecondary')),
                  h(ColorField, {
                    value: current.textSecondary, label: t('textSecondary'), t,
                    onChange: value => updateColor(scheme, 'textSecondary', value),
                  })))),
            h('section', { className: 'anycolor-sec anycolor-sec-last' },
              h('div', { className: 'anycolor-sec-head' },
                h('div', { className: 'anycolor-sec-copy' },
                  h('h3', { className: 'anycolor-sec-title' }, t('accent')),
                  h('p', { className: 'anycolor-sec-desc' }, t('accentDesc')))),
              h(ColorField, {
                value: current.accent, label: t('accentLabel'), t,
                onChange: value => updateColor(scheme, 'accent', value),
              })))),
        h('footer', { className: 'anycolor-foot' },
          h('div', {
            className: 'anycolor-status', 'data-on': state.enabled ? 'true' : 'false',
            role: 'status', 'aria-live': 'polite',
          },
            h('span', { className: 'anycolor-status-dot', 'aria-hidden': true }),
            h('span', null, state.enabled ? t('statusOn') : t('statusOff'))),
          h('div', { className: 'anycolor-foot-actions' },
            resetPending
              ? [
                h('span', { className: 'anycolor-confirm-text', key: 'reset-confirm' }, t('resetConfirm')),
                h('button', {
                  type: 'button', className: 'anycolor-btn', key: 'reset-cancel',
                  onClick: () => setResetPending(false),
                }, t('cancel')),
                h('button', {
                  type: 'button', className: 'anycolor-btn anycolor-btn-danger', key: 'reset-apply',
                  onClick: () => { resetAll(); setResetPending(false) },
                }, t('resetConfirmButton')),
              ]
              : [
                h('button', {
                  type: 'button', className: 'anycolor-btn', key: 'reset-open',
                  onClick: () => setResetPending(true),
                }, t('reset')),
                h('button', {
                  type: 'button', className: 'anycolor-btn anycolor-btn-primary', key: 'done',
                  onClick: closePanel,
                }, t('done')),
              ]))))))
    }

    const STYLES = `
:where(div:has(> [data-slot='sidebar.footer.action'])) {
  flex-wrap: wrap;
  row-gap: 2px;
}
.anycolor-trigger {
  flex: 1 0 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 42px;
  margin: 0;
  padding: 0 12px;
  box-sizing: border-box;
  border: none;
  border-radius: var(--dsw-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 14px;
  line-height: 22px;
  text-align: left;
  cursor: pointer;
  overflow: hidden;
}
.anycolor-trigger:hover { background-color: var(--dsw-alias-interactive-bg-hover); }
.anycolor-trigger:focus-visible,
.anycolor-switch:focus-visible,
.anycolor-close:focus-visible,
.anycolor-tab:focus-visible,
.anycolor-seg button:focus-visible,
.anycolor-preset:focus-visible,
.anycolor-saved-apply:focus-visible,
.anycolor-saved-delete:focus-visible,
.anycolor-btn:focus-visible,
.anycolor-link-btn:focus-visible,
.anycolor-add-stop:focus-visible,
.anycolor-quick-theme button:focus-visible,
.anycolor-stop-remove:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.anycolor-trigger-rail {
  flex: none;
  width: 36px;
  height: 36px;
  padding: 0;
  justify-content: center;
  gap: 0;
}
.anycolor-trigger-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.anycolor-trigger-dot {
  flex: none;
  width: 9px;
  height: 9px;
  margin-left: auto;
  border-radius: 50%;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);
}
.anycolor-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px 24px;
  box-sizing: border-box;
}
.anycolor-mask {
  position: absolute;
  inset: var(--dsh-frame-chrome-top, 0px) 0 0;
  background: var(--dsw-alias-bg-mask-1);
  backdrop-filter: var(--dsw-mask-blur);
}
.anycolor-modal {
  position: relative;
  z-index: 1;
  --dsw-alias-bg-base: var(--dsw-alias-hovercard-bg);
  --dsw-alias-bg-layer-1: color-mix(in srgb, var(--dsw-alias-hovercard-bg) 80%, var(--dsw-alias-hovercard-label-primary) 20%);
  --dsw-alias-bg-layer-2: var(--dsw-alias-hovercard-bg);
  --dsw-alias-label-primary: var(--dsw-alias-hovercard-label-primary);
  --dsw-alias-label-secondary: var(--dsw-alias-hovercard-label-secondary);
  --dsw-alias-label-tertiary: var(--dsw-alias-hovercard-label-tertiary);
  --dsw-alias-border-l1: color-mix(in srgb, var(--dsw-alias-hovercard-label-tertiary) 18%, transparent);
  --dsw-alias-border-l2: color-mix(in srgb, var(--dsw-alias-hovercard-label-tertiary) 30%, transparent);
  --dsw-alias-border-l3: color-mix(in srgb, var(--dsw-alias-hovercard-label-tertiary) 38%, transparent);
  --dsw-alias-border-l4: color-mix(in srgb, var(--dsw-alias-hovercard-label-tertiary) 46%, transparent);
  --dsw-alias-state-business-primary: var(--dsw-alias-hovercard-state-done);
  --dsw-alias-state-business-tertiary: color-mix(in srgb, var(--dsw-alias-hovercard-state-done) 18%, transparent);
  display: flex;
  flex-direction: column;
  width: min(920px, 100%);
  height: min(780px, calc(100vh - max(24px, var(--dsh-frame-overlay-top, 24px)) - 24px));
  overflow: hidden;
  border-radius: var(--dsw-radius-panel);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent);
  font-family: var(--dsw-font-family), -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif;
  font-size: 13px;
  line-height: 1.45;
  animation: anycolor-enter 160ms var(--ds-ease-in-out);
}
.anycolor-modal:focus { outline: none; }
@keyframes anycolor-enter {
  from { opacity: 0; transform: translateY(4px) scale(0.995); }
  to { opacity: 1; transform: none; }
}
.anycolor-head {
  flex: none;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  padding: 20px 22px 14px;
}
.anycolor-head-main { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.anycolor-logo {
  flex: none;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
  color: var(--dsw-alias-state-business-primary);
}
.anycolor-head-copy { min-width: 0; }
.anycolor-title { margin: 0; font-size: 17px; line-height: 24px; font-weight: 600; letter-spacing: -0.01em; }
.anycolor-subtitle { margin: 4px 0 0; max-width: 62ch; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 18px; }
.anycolor-head-actions { flex: none; display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 10px; }
.anycolor-quick-theme {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1);
}
.anycolor-quick-theme button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 8px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11.5px;
  line-height: 16px;
  white-space: nowrap;
  cursor: pointer;
}
.anycolor-quick-theme button:hover { color: var(--dsw-alias-label-primary); }
.anycolor-quick-theme button[aria-pressed='true'] {
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
}
.anycolor-switch-wrap { display: flex; align-items: center; gap: 8px; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 12.5px; }
.anycolor-switch {
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-state-idle-primary);
  cursor: pointer;
  transition: background-color 150ms ease;
}
.anycolor-switch[aria-checked='true'] { background: var(--dsw-alias-state-business-primary); }
.anycolor-switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-switch-thumb);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
  transition: transform 150ms ease;
}
.anycolor-switch[aria-checked='true']::after { transform: translateX(16px); }
.anycolor-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.anycolor-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.anycolor-tabs {
  flex: none;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 22px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}
.anycolor-tab {
  appearance: none;
  margin: 0 12px 0 0;
  padding: 8px 2px 10px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}
.anycolor-tab[aria-pressed='true'] {
  color: var(--dsw-alias-label-primary);
  border-bottom-color: var(--dsw-alias-state-business-primary);
}
.anycolor-tab-hint { margin-left: 8px; color: var(--dsw-alias-label-secondary); font-size: 11.5px; opacity: 0.9; }
.anycolor-body { flex: 1 1 auto; display: grid; grid-template-columns: 306px minmax(0, 1fr); min-height: 0; overflow: hidden; }
.anycolor-side {
  min-height: 0;
  overflow-y: auto;
  padding: 16px 18px 20px 22px;
  border-right: 1px solid var(--dsw-alias-border-l2);
  overscroll-behavior: contain;
}
.anycolor-main { min-height: 0; overflow-y: auto; padding: 16px 22px 18px 20px; overscroll-behavior: contain; }
.anycolor-side-sec { margin-bottom: 18px; }
.anycolor-side-sec:last-child { margin-bottom: 0; }
.anycolor-side-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
.anycolor-side-note { margin: 0 0 9px; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
.anycolor-side-title { margin: 0 0 8px; color: var(--dsw-alias-label-secondary); font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
.anycolor-side-head .anycolor-side-title { margin-bottom: 0; }
.anycolor-custom-badge {
  flex: none;
  padding: 2px 7px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, transparent);
  color: var(--dsw-alias-state-business-primary);
  font-size: 10.5px;
  line-height: 15px;
  font-weight: 600;
}
.anycolor-preview {
  display: flex;
  height: 168px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.16);
}
.anycolor-preview-side { flex: none; display: flex; flex-direction: column; gap: 7px; width: 33%; min-width: 0; padding: 12px 10px; box-sizing: border-box; }
.anycolor-preview-brand { display: flex; align-items: center; gap: 5px; overflow: hidden; font-size: 10px; line-height: 14px; font-weight: 600; white-space: nowrap; }
.anycolor-preview-mark { flex: none; display: inline-block; width: 12px; height: 12px; border-radius: 4px; }
.anycolor-preview-line { display: block; height: 5px; border-radius: 999px; }
.anycolor-preview-main { flex: 1; display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 14px 12px 12px; }
.anycolor-preview-title { overflow: hidden; font-size: 14px; line-height: 20px; font-weight: 600; white-space: nowrap; text-overflow: ellipsis; }
.anycolor-preview-sub { overflow: hidden; margin-bottom: 4px; font-size: 10px; line-height: 14px; white-space: nowrap; text-overflow: ellipsis; }
.anycolor-preview-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: auto;
  padding: 9px;
  border: 1px solid transparent;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}
.anycolor-preview-card-title { font-size: 10px; line-height: 14px; font-weight: 600; }
.anycolor-preview-pill { align-self: flex-start; margin-top: 2px; padding: 3px 9px; border-radius: 999px; font-size: 9px; line-height: 12px; font-weight: 600; }
.anycolor-presets { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
.anycolor-preset {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 5px;
  border: 1px solid transparent;
  border-radius: 11px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 11.5px;
  line-height: 16px;
  text-align: left;
  cursor: pointer;
}
.anycolor-preset:hover { background: var(--dsw-alias-interactive-bg-hover); }
.anycolor-preset[data-selected='true'] {
  border-color: var(--dsw-alias-state-business-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, transparent);
}
.anycolor-preset-swatch {
  position: relative;
  display: block;
  height: 45px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  box-sizing: border-box;
}
.anycolor-preset-swatch-side { position: absolute; inset: 0 auto 0 0; display: block; width: 31%; }
.anycolor-preset-swatch-card {
  position: absolute;
  inset: 15px 6px 6px 41%;
  display: block;
  border: 1px solid transparent;
  border-radius: 5px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  opacity: 0.94;
}
.anycolor-preset-swatch-dot { position: absolute; right: 11px; bottom: 10px; display: block; width: 9px; height: 9px; border-radius: 50%; }
.anycolor-preset-name { overflow: hidden; padding: 0 2px 1px; white-space: nowrap; text-overflow: ellipsis; }
.anycolor-saved-sec { padding-top: 14px; border-top: 1px solid var(--dsw-alias-border-l2); }
.anycolor-save-form { display: flex; gap: 6px; margin-bottom: 8px; }
.anycolor-theme-name {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 8px;
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
}
.anycolor-theme-name::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.82; }
.anycolor-theme-name:focus {
  outline: none;
  border-color: var(--dsw-alias-state-business-primary);
  box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary);
}
.anycolor-save-btn { flex: none; height: 30px; padding: 0 9px; font-size: 11.5px; }
.anycolor-btn:disabled { opacity: 0.45; cursor: not-allowed; }
.anycolor-btn:disabled:hover { background: transparent; }
.anycolor-saved-empty { margin-bottom: 0; }
.anycolor-saved-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
.anycolor-saved-card { position: relative; display: flex; min-width: 0; }
.anycolor-saved-apply {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 5px 28px 5px 5px;
  border: 1px solid transparent;
  border-radius: 11px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 11.5px;
  line-height: 16px;
  text-align: left;
  cursor: pointer;
}
.anycolor-saved-apply:hover { background: var(--dsw-alias-interactive-bg-hover); }
.anycolor-saved-name { overflow: hidden; padding: 0 2px 1px; white-space: nowrap; text-overflow: ellipsis; }
.anycolor-saved-delete {
  position: absolute;
  top: 7px;
  right: 7px;
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 58%, transparent);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
}
.anycolor-saved-delete:hover { background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); }
.anycolor-saved-delete-confirm { width: auto; padding: 0 6px; border-radius: 6px; color: var(--dsw-alias-state-error-primary); font-size: 10px; font-weight: 600; }
.anycolor-saved-delete-confirm:hover { color: var(--dsw-alias-state-error-primary); }
.anycolor-sec { padding: 14px 0; border-bottom: 1px solid var(--dsw-alias-border-l2); }
.anycolor-sec:first-child { padding-top: 2px; }
.anycolor-sec-last { padding-bottom: 2px; border-bottom: none; }
.anycolor-sec-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.anycolor-sec-copy { min-width: 0; }
.anycolor-sec-title { margin: 0; font-size: 13.5px; line-height: 20px; font-weight: 600; }
.anycolor-sec-desc { margin: 2px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 17px; }
.anycolor-seg {
  flex: none;
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1);
}
.anycolor-seg button {
  appearance: none;
  padding: 4px 10px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}
.anycolor-seg button[aria-pressed='true'] {
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
}
.anycolor-stops { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
.anycolor-gradient-bar {
  height: 8px;
  margin-bottom: 9px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  box-sizing: border-box;
}
.anycolor-stop {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 11px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 68%, transparent);
}
.anycolor-color { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
.anycolor-color-picker {
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}
.anycolor-color-picker::-webkit-color-swatch-wrapper { padding: 2px; }
.anycolor-color-picker::-webkit-color-swatch { border: none; border-radius: 6px; }
.anycolor-hex {
  width: 82px;
  height: 30px;
  padding: 0 8px;
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code), Consolas, monospace;
  font-size: 12px;
  line-height: 18px;
}
.anycolor-hex:focus, .anycolor-angle-num:focus { outline: none; border-color: var(--dsw-alias-state-business-primary); box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary); }
.anycolor-stop-remove {
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}
.anycolor-stop-remove:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.anycolor-add-stop {
  appearance: none;
  height: 30px;
  padding: 0 10px;
  border: 1px dashed var(--dsw-alias-border-l3);
  border-radius: 9px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}
.anycolor-add-stop:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.anycolor-angle { display: flex; align-items: center; gap: 9px; margin-top: 10px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.anycolor-angle-label { flex: none; }
.anycolor-angle-range { flex: 1; min-width: 60px; accent-color: var(--dsw-alias-state-business-primary); }
.anycolor-angle-num {
  width: 58px;
  height: 30px;
  padding: 0 7px;
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
}
.anycolor-angle-unit { flex: none; }
.anycolor-text-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.anycolor-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 16px; }
.anycolor-link-btn {
  appearance: none;
  flex: none;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 9px;
  background: transparent;
  color: var(--dsw-alias-state-business-primary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
}
.anycolor-link-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }
.anycolor-foot {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 22px;
  border-top: 1px solid var(--dsw-alias-border-l2);
}
.anycolor-status { display: flex; align-items: center; gap: 8px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.anycolor-status-dot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--dsw-alias-state-idle-primary); }
.anycolor-status[data-on='true'] .anycolor-status-dot { background: var(--dsw-alias-state-success-primary); }
.anycolor-foot-actions { flex: 0 1 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; }
.anycolor-confirm-text { max-width: 36ch; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 17px; }
.anycolor-btn {
  appearance: none;
  height: 32px;
  padding: 0 13px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 9px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12.5px;
  line-height: 18px;
  cursor: pointer;
  white-space: nowrap;
}
.anycolor-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }
.anycolor-btn-primary {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  font-weight: 500;
}
.anycolor-btn-primary:hover { background: var(--dsw-alias-button-primary-hover); }
.anycolor-btn-danger { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
.anycolor-btn-danger:hover { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent); }
@media (max-width: 820px) {
  .anycolor-body { grid-template-columns: minmax(0, 1fr); overflow-y: auto; }
  .anycolor-side { overflow: visible; border-right: none; border-bottom: 1px solid var(--dsw-alias-border-l2); }
  .anycolor-main { overflow: visible; }
  .anycolor-presets { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .anycolor-saved-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .anycolor-tab-hint { display: none; }
}
@media (max-width: 620px) {
  .anycolor-backdrop { padding: 12px; }
  .anycolor-modal { width: calc(100vw - 24px); height: calc(100vh - 24px); }
  .anycolor-head { flex-wrap: wrap; gap: 12px; padding: 16px 16px 12px; }
  .anycolor-head-actions { width: 100%; justify-content: space-between; }
  .anycolor-tabs { padding: 0 16px; }
  .anycolor-side { padding: 14px 16px; }
  .anycolor-main { padding: 14px 16px; }
  .anycolor-presets { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .anycolor-saved-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .anycolor-sec-head { flex-wrap: wrap; }
  .anycolor-foot { flex-wrap: wrap; padding: 12px 16px; }
  .anycolor-foot-actions { width: 100%; justify-content: flex-end; }
  .anycolor-text-grid { grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .anycolor-modal { animation: none; }
  .anycolor-switch, .anycolor-switch::after { transition: none; }
}
`

    return {
      inject: ['slots', 'theme', 'locale'],
      apply(ctx) {
        ctx.effect(function registerLocale() {
          return ctx.locale.register(NS, STRINGS)
        }, 'anycolor: locale')

        const t = ctx.locale.bind(NS)
        const activeScheme = ctx.theme.getTheme().active.colorScheme
        const initial = loadState()
        initial.editing = activeScheme === 'light' ? 'light' : 'dark'
        const store = createStore(initial)

        const openPanel = () => {
          store.update(state => ({
            ...state,
            open: true,
            editing: ctx.theme.getTheme().active.colorScheme === 'light' ? 'light' : 'dark',
          }))
        }
        const closePanel = () => {
          store.update(state => state.open ? { ...state, open: false } : state)
        }
        const setEditing = scheme => {
          if (scheme !== 'light' && scheme !== 'dark') return
          store.update(state => state.editing === scheme ? state : { ...state, editing: scheme })
        }
        const setEnabled = enabled => {
          store.update(state => state.enabled === enabled ? state : { ...state, enabled })
        }
        const setHostTheme = scheme => {
          if (scheme !== 'light' && scheme !== 'dark') return
          try {
            ctx.theme.setTheme(scheme)
          } catch (error) {
            console.error('[anycolor] failed to switch the client theme', error)
            return
          }
          store.update(state => state.editing === scheme ? state : { ...state, editing: scheme })
        }
        const applyPreset = id => {
          const preset = PRESETS.find(item => item.id === id)
          if (!preset) return
          store.update(state => {
            const scheme = state.editing === 'light' ? 'light' : 'dark'
            return {
              ...state,
              enabled: true,
              presets: { ...state.presets, [scheme]: preset.id },
              schemes: { ...state.schemes, [scheme]: clone(preset.schemes[scheme]) },
            }
          })
        }
        const editPalette = (scheme, updater) => {
          if (scheme !== 'light' && scheme !== 'dark') return
          store.update(state => {
            const previous = state.schemes[scheme]
            const next = updater(previous)
            if (next === previous) return state
            return {
              ...state,
              enabled: true,
              presets: { ...state.presets, [scheme]: 'custom' },
              schemes: { ...state.schemes, [scheme]: next },
            }
          })
        }
        const updatePaint = (scheme, key, value) => {
          if (key !== 'bg' && key !== 'sidebar') return
          editPalette(scheme, paletteValue => ({ ...paletteValue, [key]: value }))
        }
        const updateColor = (scheme, key, value) => {
          if (!['surface', 'accent', 'textPrimary', 'textSecondary'].includes(key)) return
          editPalette(scheme, paletteValue => paletteValue[key] === value ? paletteValue : { ...paletteValue, [key]: value })
        }
        const autoText = scheme => {
          editPalette(scheme, paletteValue => ({ ...paletteValue, ...automaticText(paletteValue) }))
        }
        const resetAll = () => {
          store.update(state => ({
            ...state,
            enabled: false,
            presets: { light: DEFAULT_PRESET.id, dark: DEFAULT_PRESET.id },
            schemes: clone(DEFAULT_PRESET.schemes),
          }))
        }
        const saveTheme = name => {
          const trimmed = String(name || '').trim().slice(0, MAX_THEME_NAME)
          if (!trimmed) return
          const theme = { id: createThemeId(), name: trimmed, schemes: clone(store.get().schemes) }
          store.update(state => ({
            ...state,
            savedThemes: [theme, ...(state.savedThemes || [])].slice(0, MAX_SAVED_THEMES),
          }))
        }
        const applySavedTheme = id => {
          store.update(state => {
            const theme = (state.savedThemes || []).find(item => item.id === id)
            if (!theme) return state
            return {
              ...state,
              enabled: true,
              presets: { light: 'custom', dark: 'custom' },
              schemes: clone(theme.schemes),
            }
          })
        }
        const deleteSavedTheme = id => {
          store.update(state => {
            const savedThemes = state.savedThemes || []
            if (!savedThemes.some(item => item.id === id)) return state
            return { ...state, savedThemes: savedThemes.filter(item => item.id !== id) }
          })
        }

        let removeThemeLayer = null
        let appliedSignature = null
        const syncTheme = () => {
          const state = store.get()
          if (!state.enabled) {
            if (removeThemeLayer) {
              try { removeThemeLayer() } catch (error) { /* layer already replaced or disposed */ }
              removeThemeLayer = null
            }
            appliedSignature = null
            return
          }
          const signature = JSON.stringify(state.schemes)
          if (signature === appliedSignature && removeThemeLayer) return
          try {
            removeThemeLayer = ctx.theme.overrideTokens(TOKEN_SOURCE, buildTokens(state.schemes))
            appliedSignature = signature
          } catch (error) {
            appliedSignature = null
            console.error('[anycolor] failed to apply color overrides', error)
          }
        }

        ctx.effect(function ownThemeLayer() {
          const unsubscribe = store.subscribe(syncTheme)
          syncTheme()
          return () => {
            unsubscribe()
            if (removeThemeLayer) {
              try { removeThemeLayer() } catch (error) { /* already gone */ }
              removeThemeLayer = null
            }
          }
        }, 'anycolor: theme layer')

        ctx.effect(function registerTriggerSlot() {
          return ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
            name: 'sidebar.footer.action', id: 'anycolor-trigger', order: 20,
            inject: () => ({ store, t, openPanel }),
          }, ColorTrigger))
        }, 'anycolor: sidebar trigger')

        ctx.effect(function registerOverlaySlot() {
          return ctx.slots.inject('shell.overlay', () => ctx.slots.register({
            name: 'shell.overlay', id: 'anycolor-overlay', order: 20,
            inject: () => ({
              store, t, closePanel, openPanel, setEditing, setEnabled, setHostTheme, applyPreset,
              updatePaint, updateColor, autoText, resetAll, saveTheme, applySavedTheme, deleteSavedTheme,
            }),
          }, ColorOverlay))
        }, 'anycolor: color panel')
      },
    }
  },
})
