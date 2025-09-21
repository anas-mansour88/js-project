

const getdata=async()=>{

    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data= await response.json();

    const result = data.map((user)=>{

       
     return    `<div class="card" style="width: 18rem;">
  
  <div class="card-body">
    <h5 class="card-title">${user.email}</h5>
    <p class="card-text">${user.address.city}</p>
    <p class="card-text">${user.phone}</p>
    <a href="#" class="btn btn-primary">${user.website}</a>
  </div>
</div>`
    }) .join(' ');

    document.querySelector(".address .row").innerHTML=result;
}

getdata();