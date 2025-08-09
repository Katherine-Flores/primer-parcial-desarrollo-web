document.addEventListener("DOMContentLoaded", () => {
});

function calcular(){
    // Recuperar componentes del DOM
    const montoCuenta = document.getElementById('monto').value;
    const porcentajePropina = document.getElementById('porcentaje').value;
    const pTotalPropina = document.getElementById('totalPropina');
    const pTotalCuenta = document.getElementById('totalCuenta');

    totalPropina = parseFloat(montoCuenta) * (parseFloat(porcentajePropina)/100);
    totalCuenta = parseFloat(montoCuenta) + totalPropina;

    pTotalPropina.innerHTML = `Q ${totalPropina}`;
    pTotalCuenta.innerHTML = `Q ${totalCuenta}`;

    if(porcentajePropina >= 30 ){
        pTotalPropina.style.color = 'green';
    } else if(porcentajePropina >= 20 ){
        pTotalPropina.style.color = 'orange';
    } else{
        pTotalPropina.style.color = 'red';
    }

    if(totalPropina < 2){
        alert('El total de propina es muy bajo, se estara aplicando el minimo de Q5.00');
        totalPropina = 5
        totalCuenta = parseFloat(montoCuenta) + totalPropina;
        pTotalPropina.innerHTML = `Q ${totalPropina}`;
        pTotalCuenta.innerHTML = `Q ${totalCuenta}`;
    }

}