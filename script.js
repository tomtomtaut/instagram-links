async function loadLinks() {
    try {
        const response = await fetch('links.json');
        const links = await response.json();
        
        const container = document.getElementById('links-container');
        let htmlContent = ''; // On prépare la chaîne vide

        links.forEach(link => {
            if (link.active) {
                // On construit le HTML pour chaque lien
                htmlContent += `
                    <a href="${link.url}" target="_blank" class="link-card reveal">
                        ${link.title}
                    </a>
                `;
            }
        });

        // On injecte tout en UNE SEULE FOIS (Performance ++)
        container.innerHTML = htmlContent;

    } catch (error) {
        console.error("Erreur lors du chargement des liens :", error);
    }
}

document.addEventListener('DOMContentLoaded', loadLinks);