

(async function getCurrencyBym() {
    const url = 'https://api.nbrb.by/exrates/rates/431'
    const response = await fetch(url)
    const data = await response.json()
    const BYN_TO_USD = data['Cur_OfficialRate']
    const currencyNode = document.getElementById('headerCurrency')
    currencyNode.textContent =  `$ ${BYN_TO_USD}`;
    console
})()