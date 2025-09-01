<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulario archivos PDF</title>
    <link rel="stylesheet" href="../head/bootstrap-3.4.1/dist/css/bootstrap.min.css">
    <link rel="stylesheet" href="../_head/sweetalert/sweetalert2.min.css">
    <link rel="stylesheet" href="css/estilos.css">
</head>

<body>

    <div class="container">
        <div class="row">
            <div class="col-lg-10 offset-2">
                <h1 class="text-center m-t-2">Alta de comunicado</h1>

                <form class="m-t-2" id="form_alta_comunicado">
                    <div class="form-group">
                        <label class="form-label" for="pdf">Archivo pdf</label>
                        <input type="file" name="pdf[]" id="archivoPdf" class="form-control" accept="application/pdf">

                        <br>
                        <div class="flex-between" id="contenedor-agregar">
                            <button type="button" id="btnAgregar">+</button>
                            <!-- <p class="help-block">Puedes agregar más archivos PDF adicionales si así lo deseas.</p> -->
                            <p>Puedes agregar más archivos PDF adicionales si así lo deseas.</p>
                        </div>
                    </div>

                    <!-- PDF's OPCIONALES -->
                    <div class="form-group flex-between" id="contenedor-pdfs-adicionales">
                        <label for="label-adicionales">Archivos PDF adicionales</label>
                        <!-- PDF Adicionales -->
                    </div>

                    <button type="submit" class="btn btn-primary" id="btnSubmit">Guardar</button>
                </form>
            </div>
        </div>
    </div>

    <script src="../head/jquery-3.5.1.min.js"></script>
    <script src="../head/bootstrap-3.4.1/dist/js/bootstrap.min.js"></script>
    <script src="../head/sweetalert/sweetalert2.min.js"></script>
    <script src="js/app.js"></script>
</body>

</html>