let leads = JSON.parse(localStorage.getItem("leads")) || [];

displayLeads();

function addLead(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let status = document.getElementById("status").value;

let lead = {name,email,status};
leads.push(lead);

localStorage.setItem("leads",JSON.stringify(leads));

displayLeads();
}

function displayLeads(){

let list = document.getElementById("list");
list.innerHTML="";

leads.forEach((lead,index)=>{

let li = document.createElement("li");
li.innerHTML = `
${lead.name} | ${lead.email} | ${lead.status}
<button onclick="editLead(${index})">Edit</button>
<button onclick="deleteLead(${index})">Delete</button>
`;

list.appendChild(li);

});
}

function deleteLead(i){
leads.splice(i,1);
localStorage.setItem("leads",JSON.stringify(leads));
displayLeads();
}

function editLead(i){

let newStatus = prompt("Enter new status");
leads[i].status = newStatus;

localStorage.setItem("leads",JSON.stringify(leads));
displayLeads();

}