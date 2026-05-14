import { useEffect, useState } from "react"
import TerminiService from "../../services/termini/TerminiService"
import { Button, Table } from "react-bootstrap"
import { FaPaw } from "react-icons/fa"
import { Link, useNavigate } from "react-router-dom"
import { RouteNames } from "../../constants"

export default function TerminiPregled(){

    const navigate = useNavigate()
    const [termini, setTermini] = useState([])

    useEffect(()=>{ ucitajTermine() },[])

    async function ucitajTermine() {
        await TerminiService.get().then((odgovor)=>{ setTermini(odgovor.data) })
    }

    async function obrisi(sifra) {
        if(!confirm('Sigurno obrisati termin?')) return
        await TerminiService.obrisi(sifra)
        ucitajTermine()
    }

    return(
        <>
        <Link to={RouteNames.TERMINI_NOVI} className="btn btn-success w-100 my-3">
            Dodaj novi termin
        </Link>
        <Table striped bordered hover>
            <thead>
                <tr>
                    <th>Ime psa</th>
                    <th>Vlasnik</th>
                    <th>Usluga</th>
                    <th>Datum</th>
                    <th>Cijena (€)</th>
                    <th>Obavljeno</th>
                    <th>Akcija</th>
                </tr>
            </thead>
            <tbody>
                {termini && termini.map((termin)=>(
                    <tr key={termin.sifra}>
                        <td>{termin.ime}</td>
                        <td>{termin.vlasnik}</td>
                        <td>{termin.usluga}</td>
                        <td>{termin.datum}</td>
                        <td>{termin.cijena.toFixed(2)}</td>
                        <td style={{textAlign: 'center'}}>
                            <FaPaw
                                size={22}
                                color={termin.obavljeno ? '#e91e8c' : '#ccc'}
                                className={termin.obavljeno ? 'ikona-obavljeno' : ''}
                            />
                        </td>
                        <td>
                            <Button onClick={()=>{navigate(`/termini/${termin.sifra}`)}}>
                                Promjeni
                            </Button>
                            &nbsp;&nbsp;
                            <Button variant="danger" onClick={()=>{obrisi(termin.sifra)}}>
                                Obrisi
                            </Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </Table>
        </>
    )
}
