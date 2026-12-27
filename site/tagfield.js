// Keep this function self-contained. The copied example runs it without imports.
export function initTagField(root, { tags = [], suggestions = [], onChange = () => {} } = {}) {
  const input = root.querySelector('input')
  const selected = new Set(tags.map(tag => tag.trim()).filter(Boolean))
  const known = new Set([...suggestions, ...selected].map(tag => tag.trim()).filter(Boolean))
  const list = document.createElement('div')
  const status = document.createElement('span')
  list.id = 'tag-options-' + Math.random().toString(36).slice(2)
  list.setAttribute('role', 'listbox')
  list.setAttribute('aria-label', 'タグの候補')
  status.setAttribute('role', 'status')
  input.setAttribute('role', 'combobox')
  input.setAttribute('aria-controls', list.id)
  input.setAttribute('aria-autocomplete', 'list')
  root.replaceChildren(input, list, status)

  let active = -1
  function close() {
    active = -1
    list.hidden = true
    input.setAttribute('aria-expanded', 'false')
    input.removeAttribute('aria-activedescendant')
  }

  function show() {
    close()
    list.replaceChildren()
    const query = input.value.trim()
    const term = query.toLowerCase()
    const matches = [...known].filter(tag => !selected.has(tag) && tag.toLowerCase().includes(term))
    if (query && !selected.has(query) && !known.has(query)) matches.push(query)
    matches.forEach((tag, index) => {
      const option = document.createElement('div')
      option.id = list.id + '-' + index
      option.setAttribute('role', 'option')
      option.setAttribute('aria-selected', 'false')
      option.dataset.value = tag
      option.textContent = known.has(tag) ? tag : `「${tag}」を追加`
      option.onclick = () => add(tag)
      list.append(option)
    })
    list.hidden = !matches.length
    list.scrollTop = 0
    input.setAttribute('aria-expanded', String(!list.hidden))
  }

  function render() {
    for (const button of root.querySelectorAll('button')) button.remove()
    for (const tag of selected) {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = tag
      button.setAttribute('aria-label', tag + 'を削除')
      button.onclick = () => {
        selected.delete(tag)
        update(`「${tag}」を削除しました。`)
      }
      input.before(button)
    }
  }

  function update(message) {
    render()
    input.focus()
    show()
    status.removeAttribute('data-error')
    status.textContent = message
    onChange([...selected])
  }

  function add(tag) {
    if (!tag) return
    if (selected.has(tag)) {
      status.setAttribute('data-error', '')
      status.textContent = `「${tag}」は追加済みです。`
      return
    }
    selected.add(tag)
    input.value = ''
    update(`「${tag}」を追加しました。`)
  }

  // Keep focus on the input until the matching click, including on touch screens.
  list.onpointerdown = event => event.preventDefault()
  input.onfocus = show
  input.onclick = show
  input.onblur = close
  input.oninput = () => {
    status.removeAttribute('data-error')
    status.textContent = ''
    show()
  }
  input.onkeydown = event => {
    if (event.isComposing || event.keyCode === 229) return
    if (event.key === 'Escape' && !list.hidden) {
      event.preventDefault()
      event.stopPropagation()
      close()
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (list.hidden) show()
      const options = list.children
      if (!options.length) return
      event.preventDefault()
      options[active]?.setAttribute('aria-selected', 'false')
      if (event.key === 'ArrowDown') active = (active + 1) % options.length
      else active = active <= 0 ? options.length - 1 : active - 1
      options[active].setAttribute('aria-selected', 'true')
      input.setAttribute('aria-activedescendant', options[active].id)
      options[active].scrollIntoView({ block: 'nearest' })
    } else if (event.key === 'Enter') {
      event.preventDefault()
      add(list.children[active]?.dataset.value ?? input.value.trim())
    }
  }
  render()
  close()
}

export const tagFieldExample = { tags: ['企画'], suggestions: ['企画', 'デザイン', '開発', 'レビュー'] }

export function tagFieldParts(part) {
  const input = '<input aria-label="タグ" placeholder="タグを追加" autocomplete="off">'
  return [
    part('tag-field', 'Tag Field', 'タグの入力・候補の選択', '入力',
      '入力欄を選ぶと候補が開きます。上下の矢印キーで選び、Enter キーで追加します。新しいタグも入力できます。タグを押すと削除できます。候補の表示とタグの編集には、例に含まれる JavaScript を使います。', {
        基本: `<div class="mono-tag-field">
  ${input}
</div>
<script>
(${initTagField.toString()})(document.currentScript.previousElementSibling, ${JSON.stringify(tagFieldExample, null, 2)})
</script>`,
      }, `<div class="mono-tag-field"><button type="button">企画</button>${input}</div>`),
  ]
}
