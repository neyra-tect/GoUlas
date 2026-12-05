/*
 * Skrip yang dijalankan di <head> sebelum halaman digambar, supaya tema tidak berkedip.
 * Modul ini tanpa "use client" agar bisa dipakai di layout server.
 * Aturan jamnya harus sama dengan temaJam di lib/tema.ts.
 */
export const KUNCI_TEMA = "goulas-tema";

export const skripTema = `(function(){var t="malam";try{var p=localStorage.getItem("${KUNCI_TEMA}");if(p==="malam"||p==="siang"||p==="sore"){t=p}else{var h=new Date().getHours();t=h>=6&&h<15?"siang":h>=15&&h<18?"sore":"malam"}}catch(e){}document.documentElement.dataset.tema=t})()`;
