import{i as e}from"./preload-helper-BdFrVu1K.js";import{t}from"./iframe-BvvXWVGx.js";import{t as n}from"./jsx-runtime-qdnJa6f1.js";function r({categories:e,selectedCategory:t,onSelectCategory:n}){return(0,i.jsxs)(`div`,{className:`filter-container`,children:[(0,i.jsx)(`div`,{className:`filter-title`,children:`Kategori Populer`}),(0,i.jsxs)(`div`,{className:`chips-list`,children:[(0,i.jsx)(`button`,{onClick:()=>n(``),className:`chip ${t===``?`active`:``}`,children:`#semua`},`all`),e.map(e=>(0,i.jsxs)(`button`,{onClick:()=>n(e),className:`chip ${t===e?`active`:``}`,children:[`#`,e]},e))]})]})}var i,a=e((()=>{i=n(),r.__docgenInfo={description:``,methods:[],displayName:`CategoryFilter`}})),o,s,c,l,u;e((()=>{t(),a(),o=n(),s={title:`Components/CategoryFilter`,component:r,argTypes:{onSelectCategory:{action:`onSelectCategory`}},decorators:[e=>(0,o.jsx)(`div`,{style:{padding:`2rem`,background:`#080c14`,minHeight:`200px`},children:(0,o.jsx)(e,{})})]},c={args:{categories:[`react`,`redux`,`testing`,`vite`],selectedCategory:``}},l={args:{categories:[`react`,`redux`,`testing`,`vite`],selectedCategory:`react`}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    categories: ['react', 'redux', 'testing', 'vite'],
    selectedCategory: ''
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    categories: ['react', 'redux', 'testing', 'vite'],
    selectedCategory: 'react'
  }
}`,...l.parameters?.docs?.source}}},u=[`Default`,`SelectedReact`]}))();export{c as Default,l as SelectedReact,u as __namedExportsOrder,s as default};