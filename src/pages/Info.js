import { useState } from "react";
import useFetch from "../hooks/useFetch";

function Info() {

    const [cep, setCep] = useState("90460210")

    const [cepForm, setCepForm] = useState("90460210")

    const [data] = useFetch(`https://viacep.com.br/ws/${cep}/json/`)

    function handleGetCep() {

        if (cepForm !== "") {

            setCep(cepForm)
        }
    }

    return (
        <>

            <b>Cep:</b>

                <input
                    type="text"
                    value={cepForm}
                    onChange={(event) => {
                        setCepForm(event.target.value)
                    }}
                />

                <button onClick={handleGetCep}>
                    <b>Pesquisar</b>
                </button>

            <h1>
                {data.cep} - {data.bairro} - {data.localidade}
            </h1>

            <p>
                Webservice de CEP:{" "}
                <a href="https://viacep.com.br/ws/95535000/json/">
                    https://viacep.com.br/ws/95535000/json/
                </a>
            </p>

        </>
    )
}

export default Info;