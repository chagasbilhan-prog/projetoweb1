document.getElementById('meuFormulario').addEventListener('submit', function (event) {
    // Impede o recarregamento padrão da página
    event.preventDefault();

    // Aqui você pode colocar a lógica de validação se quiser, 
    // mas o HTML já está segurando a regra de 1-8 caracteres.

    // Redireciona para o seu site principal
    window.location.href = "site_principal.html";
});



