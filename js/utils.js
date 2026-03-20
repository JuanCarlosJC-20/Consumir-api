function loadData(table, registers, fields){
    clearTable(table);

    if(Array.isArray(registers)){
        registers.forEach(register=>{
            loadTable(table, register, fields);
        });
    }else{
        loadTable(table, registers, fields);
    }
}

function loadTable(table, data, fields){

    var register = document.createElement("tr");Ñ

    fields.forEach(field => {
        const cell = document.createElement("td");
        cell.innerText = data[field] ?? ""; // evita undefined
        register.appendChild(cell);
    });

    table.appendChild(register);
}

function clearTable(table){
    table.innerHTML="";
}