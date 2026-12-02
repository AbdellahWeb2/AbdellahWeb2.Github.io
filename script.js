    
    // Load chart data 
    
    fetch("data.json")
    .then(function(response) {
    return response.json();
    })

    .then(function(data){
     
    const amounts = data.map(function (item) {
        return item.amount;
    });
    const maxAmount = Math.max(...amounts);
    data.forEach(function (item) {
  const bar = document.getElementById(item.day);
  bar.style.height = `${item.amount * 3}px`;
  bar.style.backgroundColor = "hsl(10, 79%, 65%)";
  if (item.amount === maxAmount) {
    bar.style.backgroundColor =  "hsl(186, 34%, 65%)";
}
  
  const amount = bar.previousElementSibling;
  amount.textContent = `$${item.amount}`;
    });
});
    

    