import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/vitepress-worldskill-2026/',
  title: 'WorldSkill 2026',
  description: 'คู่มือฝึกซ้อม Web Technologies สำหรับการแข่งขัน WorldSkill 2026',
  lang: 'th',

  themeConfig: {
    siteTitle: 'WS2026 Docs',

    nav: [
      { text: 'หน้าแรก', link: '/' },
      { text: 'Backend', link: '/backend/' },
      { text: 'Frontend', link: '/frontend/' },
    ],

    sidebar: {
      '/backend/': [
        {
          text: 'Backend Development',
          items: [
            { text: 'ภาพรวม', link: '/backend/' },
          ],
        },
        {
          text: '1. JavaScript พื้นฐาน',
          collapsed: false,
          items: [
            { text: 'ภาพรวม', link: '/backend/01-javascript-basics/' },
            { text: '01. Variables & Data Types', link: '/backend/01-javascript-basics/01-variables' },
            { text: '02. Functions & Arrow Functions', link: '/backend/01-javascript-basics/02-functions' },
            { text: '03. Template Literals', link: '/backend/01-javascript-basics/03-template-literals' },
            { text: '04. Destructuring & Spread', link: '/backend/01-javascript-basics/04-destructuring' },
            { text: '05. String & Array Methods', link: '/backend/01-javascript-basics/05-string-array-methods' },
            { text: '06. Optional Chaining & ??', link: '/backend/01-javascript-basics/06-optional-chaining' },
            { text: '07. Math & Number', link: '/backend/01-javascript-basics/07-math-number' },
            { text: '08. try / catch', link: '/backend/01-javascript-basics/08-try-catch' },
            { text: '09. Async Patterns', link: '/backend/01-javascript-basics/09-async-patterns' },
            { text: '10. async / await', link: '/backend/01-javascript-basics/10-async-await' },
            { text: '🧪 Lab', link: '/backend/01-javascript-basics/99-lab' },
          ],
        },
        {
          text: '2. Node.js',
          collapsed: false,
          items: [
            { text: 'ภาพรวม', link: '/backend/02-nodejs/' },
            { text: '01. CommonJS', link: '/backend/02-nodejs/01-commonjs' },
            { text: '02. dotenv', link: '/backend/02-nodejs/02-dotenv' },
            { text: '03. npm & package.json', link: '/backend/02-nodejs/03-npm-package' },
            {
              text: 'Express',
              collapsed: false,
              items: [
                { text: 'ภาพรวม', link: '/backend/02-nodejs/express/' },
                { text: '01. App Setup', link: '/backend/02-nodejs/express/01-app-setup' },
                { text: '02. Routing', link: '/backend/02-nodejs/express/02-routing' },
                { text: '03. Request & Response', link: '/backend/02-nodejs/express/03-req-res' },
                { text: '04. CORS', link: '/backend/02-nodejs/express/04-cors' },
                { text: '05. HTTP Status Codes', link: '/backend/02-nodejs/express/05-http-status' },
                { text: '06. Response Format', link: '/backend/02-nodejs/express/06-response-format' },
                { text: '07. File Response (CSV & PDF)', link: '/backend/02-nodejs/express/07-file-response' },
                {
                  text: 'Middleware',
                  collapsed: false,
                  items: [
                    { text: 'ภาพรวม', link: '/backend/02-nodejs/express/middleware/' },
                    { text: '01. Concept & next()', link: '/backend/02-nodejs/express/middleware/01-concept' },
                    { text: '02. JWT Basics', link: '/backend/02-nodejs/express/middleware/02-jwt-basics' },
                    { text: '03. authenticate', link: '/backend/02-nodejs/express/middleware/03-authenticate' },
                    { text: '04. authorize', link: '/backend/02-nodejs/express/middleware/04-authorize' },
                    { text: '05. autoClose', link: '/backend/02-nodejs/express/middleware/05-autoclose' },
                    { text: '🧪 Lab', link: '/backend/02-nodejs/express/middleware/99-lab' },
                  ],
                },
                { text: '🧪 Lab', link: '/backend/02-nodejs/express/99-lab' },
              ],
            },
            { text: '🧪 Lab', link: '/backend/02-nodejs/99-lab' },
          ],
        },
        {
          text: '3. Database (mysql2)',
          collapsed: false,
          items: [
            { text: 'ภาพรวม', link: '/backend/03-database/' },
            { text: '00. Schema & Tables', link: '/backend/03-database/00-schema' },
            { text: '01. Connection Pool', link: '/backend/03-database/01-connection-pool' },
            { text: '02. SELECT', link: '/backend/03-database/02-select' },
            { text: '03. INSERT & UPDATE', link: '/backend/03-database/03-insert-update' },
            { text: '04. JOIN', link: '/backend/03-database/04-join' },
            { text: '05. Aggregate Functions', link: '/backend/03-database/05-aggregate' },
            { text: '06. CASE WHEN', link: '/backend/03-database/06-case-when' },
            { text: '07. RANK() OVER', link: '/backend/03-database/07-rank-over' },
            { text: '08. LIMIT & OFFSET', link: '/backend/03-database/08-limit-offset' },
            { text: '🧪 Lab', link: '/backend/03-database/99-lab' },
          ],
        },
        {
          text: '4. Business Logic',
          collapsed: false,
          items: [
            { text: 'ภาพรวม', link: '/backend/04-business-logic/' },
            { text: '01. Session State Machine', link: '/backend/04-business-logic/01-session-state' },
            { text: '02. Business Rules', link: '/backend/04-business-logic/02-business-rules' },
            { text: '03. Pagination Utility', link: '/backend/04-business-logic/03-pagination-utility' },
            { text: '🧪 Lab', link: '/backend/04-business-logic/99-lab' },
          ],
        },
      ],
      '/frontend/': [
        {
          text: 'Frontend Development',
          items: [
            { text: 'ภาพรวม', link: '/frontend/' },
          ],
        },
      ],
    },

    outline: {
      label: 'สารบัญหน้านี้',
      level: [2, 3],
    },

    docFooter: {
      prev: 'บทที่แล้ว',
      next: 'บทถัดไป',
    },

    darkModeSwitchLabel: 'ธีม',

    search: {
      provider: 'local',
    },

    footer: {
      message: 'WorldSkill 2026 Web Technologies — สำหรับการฝึกซ้อมเท่านั้น',
    },
  },
})
