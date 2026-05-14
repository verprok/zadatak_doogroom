import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import TerminiService from "../../services/termini/TerminiService"
import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"

export default function TerminPromjena(){
    const navigate = useNavigate()
    const params = useParams()
    const [termin, setTermin] = useState({})
    const [obavljeno, setObavljeno] = useState(false)

    useEffect(()=>{ ucitajTermin() },[])

    async function ucitajTermin() {
        await TerminiService.getBySifra(params.sifra).then((odgovor)=>{
            setTermin(odgovor.data)
            setObavljeno(odgovor.data.obavljeno)
        })
    }

    async function promjeni(termin) {
        await TerminiService.promjeni(params.sifra, termin).then(()=>{ navigate(RouteNames.TERMINI) })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const p = new FormData(e.target)
        promjeni({
            ime: p.get('ime'),
            vlasnik: p.get('vlasnik'),
            usluga: p.get('usluga'),
            datum: p.get('datum'),
            cijena: parseFloat(p.get('cijena')),
            obavljeno: obavljeno
        })
    }

    return(
        <>
            <h3>Promjena termina</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="ime">
                    <Form.Label>Ime psa</Form.Label>
                    <Form.Control type="text" name="ime" required defaultValue={termin.ime}/>
                </Form.Group>
                <Form.Group controlId="vlasnik">
                    <Form.Label>Vlasnik</Form.Label>
                    <Form.Control type="text" name="vlasnik" defaultValue={termin.vlasnik}/>
                </Form.Group>
                <Form.Group controlId="usluga">
                    <Form.Label>Usluga</Form.Label>
                    <Form.Select name="usluga" value={termin.usluga || ''} onChange={(e)=>setTermin({...termin, usluga: e.target.value})}>
                        <option>Kupanje</option>
                        <option>Sisanje</option>
                        <option>Manikura</option>
                        <option>Bojanje</option>
                        <option>Kompletan tretman</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="datum">
                    <Form.Label>Datum</Form.Label>
                    <Form.Control type="date" name="datum" defaultValue={termin.datum}/>
                </Form.Group>
                <Form.Group controlId="cijena">
                    <Form.Label>Cijena (€)</Form.Label>
                    <Form.Control type="number" name="cijena" min="0" step="0.01" defaultValue={termin.cijena}/>
                </Form.Group>
                <Form.Group controlId="obavljeno">
                    <Form.Check label="Obavljeno" name="obavljeno" checked={obavljeno} onChange={(e)=>setObavljeno(e.target.checked)}/>
                </Form.Group>
                <Row className="mt-4">
                    <Col><Link to={RouteNames.TERMINI} className="btn btn-danger">Odustani</Link></Col>
                    <Col><Button type="submit" variant="success">Promjeni termin</Button></Col>
                </Row>
            </Form>
        </>
    )
}
