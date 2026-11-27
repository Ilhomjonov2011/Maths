import{create}from'zustand';import{load,save}from'../services/storage';
const initial=load();
export const useApp=create((set,get)=>({data:initial,update:(patch)=>set(s=>{const data={...s.data,...patch};save(data);return{data}}),patchProfile:(p)=>get().update({profile:{...get().data.profile,...p}})}));
