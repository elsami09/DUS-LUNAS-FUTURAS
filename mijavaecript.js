// Selección de elementos
const form = document.querySelector('.formulario');
const resultado = document.querySelector('.resultado');
const fechaInput = document.querySelector('.input-edad');

// Limitar fecha máxima a hoy
fechaInput.max = new Date().toISOString().split('T')[0];

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validación de fecha
    const fechaNacimiento = new Date(fechaInput.value);
    if (!fechaNacimiento || isNaN(fechaNacimiento.getTime())) {
        alert('Introduce una fecha válida');
        return;
    }

    // Esperanza de vida promedio
    const esperanzaVida = 75;

    // Calcular edad actual
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const cumpleEsteAno = new Date(hoy.getFullYear(), fechaNacimiento.getMonth(), fechaNacimiento.getDate());
    if (hoy < cumpleEsteAno) edad--;

    // Años restantes
    const anosRestantes = Math.max(0, esperanzaVida - edad);

    // Número aproximado de lunas llenas (12 por año)
    const lunasRestantes = Math.round(anosRestantes * 12);

    // Mostrar resultado con mensaje bonito
    resultado.textContent = `≈ ${lunasRestantes} lunas llenas te esperan 🌙`;
});
