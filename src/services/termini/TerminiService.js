import { termini } from "./TerminiPodaci";

async function get(){ return {data: [...termini]} }
async function getBySifra(sifra){ return {data: termini.find(t => t.sifra === parseInt(sifra))} }
async function dodaj(termin){
    termin.sifra = termini.length === 0 ? 1 : termini[termini.length-1].sifra + 1
    termini.push(termin)
}
async function promjeni(sifra, termin){
    const i = termini.findIndex(t => t.sifra === parseInt(sifra))
    termini[i] = {...termini[i], ...termin}
}
async function obrisi(sifra){
    termini.splice(termini.findIndex(t => t.sifra === parseInt(sifra)), 1)
}
export default{ get, getBySifra, dodaj, promjeni, obrisi }
