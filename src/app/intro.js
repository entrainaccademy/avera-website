"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function Intro(){
  const [show,setShow]=useState(true);
  useEffect(()=>{
    if(sessionStorage.getItem("avera-intro") || matchMedia("(prefers-reduced-motion: reduce)").matches){setShow(false)}
    else {sessionStorage.setItem("avera-intro","1");const timer=setTimeout(()=>setShow(false),2500);return()=>clearTimeout(timer)}
  },[]);
  useEffect(()=>{
    const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");o.unobserve(e.target)}}),{threshold:.12});
    document.querySelectorAll(".reveal").forEach(e=>o.observe(e));
    return()=>o.disconnect();
  },[]);
  useEffect(()=>{
    const section=document.querySelector(".manifesto");
    if(!section || matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    section.classList.add("motion-ready");
    const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){section.classList.add("is-assembled");observer.disconnect()}},{threshold:.18});
    observer.observe(section);
    return()=>observer.disconnect();
  },[]);
  return show?<div className="intro" aria-label="Avera opening animation"><div className="intro-brand" aria-hidden="true"><Image src="/avera-logo.png" alt="" width={1391} height={345} priority/></div><div className="intro-rule" aria-hidden="true"/><button className="intro-skip" onClick={()=>setShow(false)}>Skip intro <span aria-hidden="true">↗</span></button></div>:null;
}

