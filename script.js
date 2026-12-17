const repositoryList = document.querySelector("#repositories");
const statusMessage = document.querySelector("#status");

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "medium",
  timeZone: "UTC",
});

function renderRepository(repository) {
  const item = document.createElement("li");
  item.className = "repository-item";

  const link = document.createElement("a");
  link.className = "repository-link";
  link.href = repository.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = repository.name;

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = repository.description;

  const metadata = document.createElement("div");
  metadata.className = "repository-meta";

  const language = document.createElement("span");
  language.textContent = repository.language;

  const starredDate = document.createElement("span");
  const parsedDate = new Date(`${repository.starredAt}T00:00:00Z`);
  starredDate.textContent = `Com estrela em ${dateFormatter.format(parsedDate)}`;

  metadata.append(language, starredDate);
  item.append(link, description, metadata);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Falha ao carregar os dados: ${response.status}`);
    }

    const repositories = await response.json();
    repositoryList.replaceChildren(...repositories.map(renderRepository));
    statusMessage.textContent = repositories.length
      ? `${repositories.length} repositórios na lista.`
      : "Nenhum repositório encontrado.";
  } catch (error) {
    statusMessage.textContent = "Não foi possível carregar os repositórios. Tente novamente mais tarde.";
    console.error(error);
  }
}

loadRepositories();