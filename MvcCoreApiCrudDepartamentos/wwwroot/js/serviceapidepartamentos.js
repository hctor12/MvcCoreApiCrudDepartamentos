let url = "https://apicorecruddepartamentoshgf.azurewebsites.net/";

function getDepartamentosAsync(callBack) {
    let request = "api/departamentos";
    $.ajax({
    url: url + request,
    type: "GET",
    dataType: "json",
    success: function (data) {
        console.log("Leyendo...");
        callBack(data);
    }
})
}

function convertDeptToJson(id, nombre, localidad) {
    let dept = new Object();
    dept.idDepartamento = id;
    dept.nombre = nombre;
    dept.localidad = localidad;
    var json = JSON.stringify(dept);
    return json;
}

function createDepartamentoAsync(id, nombre, localidad, callBack) {
    let request = `Create/${id}/${nombre}/${localidad}`;
    $.ajax({
        url: url + request,
        method: "POST",
        contentType: "application/json",
        success: function () {
            console.log("Insertado correctamente");
            callBack();
        }
    })
}

function updateDepartamentoAsync(id, nombre, localidad, callBack) {
    var json = convertDeptToJson(id, nombre, localidad, callBack);
    let request = `api/departamentos`;
    $.ajax({
        url: url + request,
        method: "PUT",
        contentType: "application/json",
        data: json,
        success: function () {
            console.log("Actualizado correctamente");
            callBack();
        }
    })
}

function deleteDepartamentoAsync(id, callBack) {
    let request = `api/departamentos/${id}`;
    $.ajax({
        url: url + request,
        method: "DELETE",
        contentType: "application/json",
        success: function () {
            console.log("Eliminado correctamente");
            callBack();
        }
    })
}

