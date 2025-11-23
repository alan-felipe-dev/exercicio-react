const LabelButton = () => {

    function mostrarLabel() {
        const btn = document.querySelector('.btn2')
        alert(`A label desse botão é ${btn.getAttribute('label')}`)
    }

    return (
        <button onClick={mostrarLabel} className="btn2" label="Baixar CV">Baixar CV</button>
    )
}

export default LabelButton