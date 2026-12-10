'use client';
import {useEffect,useState} from 'react';
import type {Repo} from '@/services/storage';
export function useCollection<T extends {id:string}>(repo:Repo<T>){
 const [items,setItems]=useState<T[]>([]);const [loading,setLoading]=useState(true);
 useEffect(()=>{repo.list().then(d=>{setItems(d);setLoading(false)})},[repo]);
 const commit=(next:T[])=>{setItems(next);void repo.save(next)};
 return {items,loading,
  upsert:(it:T)=>commit(items.some(i=>i.id===it.id)?items.map(i=>i.id===it.id?it:i):[it,...items]),
  remove:(id:string)=>commit(items.filter(i=>i.id!==id))};
}
