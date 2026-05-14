import { Button, Col, Form, Row } from "react-bootstrap"
import { RouteNames } from "../../constants"
import { Link, useNavigate } from "react-router-dom"
import TerminiService from "../../services/termini/TerminiService"

export default function TerminNovi(){
    const navigate = useNavigate()

    async function dodaj(termin){
        await TerminiService.dodaj(termin).then(()=>{ navigate(RouteNames.TERMINI) })
    }

    function odradiSubmit(e){
        e.preventDefault()
        const p = new FormData(e.target)
        dodaj({
            ime: p.get('ime'),
            vlasnik: p.get('vlasnik'),
            usluga: p.get('usluga'),
            datum: p.get('datum'),
            cijena: parseFloat(p.get('cijena')),
            obavljeno: p.get('obavljeno') === 'on'
        })
    }

    return (
        <>
            <h3>Unos novog termina</h3>
            <Form onSubmit={odradiSubmit}>
                <Form.Group controlId="ime">
                    <Form.Label>Ime psa</Form.Label>
                    <Form.Control type="text" name="ime" required />
                </Form.Group>
                <Form.Group controlId="vlasnik">
                    <Form.Label>Vlasnik</Form.Label>
                    <Form.Control type="text" name="vlasnik" />
                </Form.Group>
                <Form.Group controlId="usluga">
                    <Form.Label>Usluga</Form.Label>
                    <Form.Select name="usluga">
                        <option>Kupanje</option>
                        <option>Sisanje</option>
                        <option>Manikura</option>
                        <option>Bojanje</option>
                        <option>Kompletan tretman</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group controlId="datum">
                    <Form.Label>Datum</Form.Label>
                    <Form.Control type="date" name="datum" />
                </Form.Group>
                <Form.Group controlId="cijena">
                    <Form.Label>Cijena (€)</Form.Label>
                    <Form.Control type="number" name="cijena" min="0" step="0.01" />
                </Form.Group>
                <Form.Group controlId="obavljeno">
                    <Form.Check label="Obavljeno" name="obavljeno" />
                </Form.Group>
                <Row className="mt-4">
                    <Col><Link to={RouteNames.TERMINI} className="btn btn-danger">Odustani</Link></Col>
                    <Col><Button type="submit" variant="success">Dodaj termin</Button></Col>
                </Row>
            </Form>
        </>
    )
}
