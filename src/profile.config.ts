// 首页个人资料。把下方示例替换为自己的内容，列表设为 [] 可隐藏对应栏目。
type Entry = {
  title: string
  detail: string
  date: string
  url?: string
}

export const profile = {
  location: '上海',
  github: 'https://github.com/shaneworld',

  // 每个字符串显示为一个段落。
  about: ['你好，我是 Shane，欢迎来到我的博客！'],

  // 可复制整个对象添加多条记录。可选链接写作 url: 'https://example.com'
  education: [
    { title: '河海大学', detail: '自动化 · 学士', date: '2021.08 – 2025.06' }
  ] as Entry[],

  certifications: [
    // { title: 'CS50x', detail: 'CS50', date: '2023.08' },
  ] as Entry[],

  skills: [
    { title: '语言', skills: ['Python', 'Java', 'C'] },
    { title: '工具', skills: ['Linux', 'Git', 'Shell'] }
  ]
}
