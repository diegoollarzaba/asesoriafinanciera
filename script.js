// Función para mostrar errores de validación
function setError(id, message){
  const el = document.querySelector(`[data-error-for="${id}"]`);
  if(el){ el.textContent = message || ""; }
}

// Validaciones básicas
function validateForm(data){
  let ok = true;

  if(!data.nombre || data.nombre.trim().length < 3){
    setError("nombre", "Ingresa tu nombre (mínimo 3 caracteres).");
    ok = false;
  } else setError("nombre");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(data.email)){
    setError("email", "Correo inválido.");
    ok = false;
  } else setError("email");

  const telDigits = (data.telefono || "").replace(/\D/g,"");
  if(telDigits.length < 8){
    setError("telefono", "Ingresa un teléfono válido.");
    ok = false;
  } else setError("telefono");

  if(!data.producto){
    setError("producto", "Selecciona un producto.");
    ok = false;
  } else setError("producto");

  return ok;
}

document.addEventListener("DOMContentLoaded", ()=>{
  const form = document.getElementById("quoteForm");
  const success = document.querySelector(".form__success");

  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    // Limpia errores
    ["nombre","email","telefono","producto","mensaje"].forEach(id=>setError(id));

    if(!validateForm(data)) return;

    // Simulación de envío
    form.querySelector('button[type="submit"]').disabled = true;
    form.querySelector('button[type="submit"]').textContent = "Enviando...";

    setTimeout(()=>{
      form.reset();
      form.querySelector('button[type="submit"]').disabled = false;
      form.querySelector('button[type="submit"]').textContent = "Enviar solicitud";
      success.hidden = false;
      setTimeout(()=>{ success.hidden = true; }, 5000);
    }, 1200);
  });
});