console.log("Desde app.js");
$(document).ready(function () {
  $("#contenedor-agregar").hide();
  $("#contenedor-pdfs-adicionales").hide();

  // Validar envío
  $("#btnSubmit").on("click", function (e) {
    let archivoPdf = $("#archivoPdf").val();

    if (!archivoPdf) {
      e.preventDefault();

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "El archivo PDF es obligatorio",
      });
      $("#archivoPdf").focus();
      return false;
    }
  });

  // Muestra los contenedores si existe un archivo PDF
  $("#archivoPdf").on("change", function () {
    if (this.files && this.files.length > 0) {
      $("#contenedor-agregar").show();
      $("#contenedor-pdfs-adicionales").show();

      $("#btnAgregar")
        .off("click")
        .on("click", function () {
          let inputs = $('#contenedor-pdfs-adicionales input[type="file"]');

          // Valida que el últmo input no esté vacío
          if (inputs.length > 0) {
            let ultimoInput = inputs.last();
            if (!ultimoInput.val()) {
              Swal.fire({
                icon: "warning",
                title: "Archivo faltante",
                text: "Debes seleccionar un archivo antes de agregar otro.",
                confirmButtonText: "Entendido",
              });
              ultimoInput.focus();
              return;
            }
          }

          let contenedor = $("<div>").addClass("form-group");
          let inputGroup = $("<div>").addClass("input-group");

          let inputNuevoPdf = $("<input>")
            .attr("type", "file")
            .attr("name", "archivosAdicionales[]")
            .addClass("form-control")
            .attr("accept", "application/pdf")
            .on("change", function () {
              // Valida que el nombre no se repita
              let nuevoNombre = this.files.length > 0 ? this.files[0].name : "";
              if (nuevoNombre) {
                let duplicado = false;
                $('input[type="file"]').each(function () {
                  if (
                    this !== inputNuevoPdf[0] &&
                    this.files.length > 0 &&
                    this.files[0].name === nuevoNombre
                  ) {
                    duplicado = true;
                    return false;
                  }
                });

                if (duplicado) {
                  Swal.fire({
                    icon: "error",
                    title: "Archivo duplicado",
                    text: "Ya seleccionaste un archivo con el mismo nombre.",
                  });
                  $(this).val("");
                }
              }
            });

          let spanBtn = $("<span>")
            .addClass("input-group-btn")
            .append(
              $("<button>")
                .attr("type", "button")
                .addClass("btn btn-danger btn-sm")
                .text("X")
                .on("click", function () {
                  Swal.fire({
                    title: "¿Remover archivo?",
                    text: "Este archivo será removido.",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#d33",
                    cancelButtonColor: "#3085d6",
                    confirmButtonText: "Sí, remover",
                    cancelButtonText: "Cancelar",
                  }).then((result) => {
                    if (result.isConfirmed) {
                      contenedor.remove();
                      Swal.fire(
                        "Eliminado",
                        "El archivo fue removido.",
                        "success"
                      );
                    }
                  });
                })
            );

          inputGroup.append(inputNuevoPdf).append(spanBtn);
          contenedor.append(inputGroup);

          $("#contenedor-pdfs-adicionales").append(contenedor);
        });
    } else {
      $("#contenedor-pdfs-adicionales").hide();
    }
  });
});
