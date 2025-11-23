const ColorText = () => {

    function trocarCor() {
        const btn = document.querySelector('.btn1')
        btn.classList.toggle('btn-upper')
    }

    return (
            <button onClick={() => trocarCor()} className="btn1">clique aqui para mudar a cor e deixar as letras em uppercase</button>
    )
}

export default ColorText