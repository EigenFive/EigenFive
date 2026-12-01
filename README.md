# Eat Bureaucracy for Breakfast
Navigating German bureaucracy can feel like a maze for newcomers—especially when forms, supporting documents, and procedures vary across local authorities. Eat Bureaucracy for Breakfast simplifies complex administrative workflows (starting with international student residence permits or comparable processes) through a guided, conversational experience.

## Architecture Overview

Each service runs in its own dedicated Docker container over an internal Docker Compose network:

| Service | Container Name | Tech Stack | Host Port | Internal Port |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend** | `eigenfive-frontend-1` | React + Vite | `5173` | `5173` |
| **Backend** | `eigenfive-backend-1` | Python 3.12 + Flask + SQLAlchemy (`psycopg`) | `8000` | `5000` |
| **Database** | `eigenfive-db-1` | PostgreSQL 16 (Alpine) | `5432` | `5432` |

> **Why host port `8000`?** On macOS, AirPlay Receiver (`ControlCenter`) occupies port `5000` by default. Mapping `"8000:5000"` avoids port conflicts while keeping Flask on its default port `5000` inside the container.

---

## Project Structure

```text
eigenfive/
├── .devcontainer/
│   └── devcontainer.json      # VS Code Dev Container config (attaches to backend)
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app.py
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       └── App.jsx
├── .env                       # PostgreSQL credentials (not committed to Git)
├── docker-compose.yml         # Multi-container orchestration
└── README.md
```

---

## Prerequisites

1. **Docker Runtime:** Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) (or Colima + Docker Compose v2) and confirm it is running.
2. **Visual Studio Code:** Install [VS Code](https://code.visualstudio.com/).
3. **Required VS Code Extensions:**
   - **Dev Containers** (`ms-vscode-remote.remote-containers`)
   - **Container Tools / Docker** (`ms-azuretools.vscode-docker`)
4. **Optional Local Database Extension:**
   - **PostgreSQL** (`ms-ossdata.vscode-pgsql`) or **SQLTools** (`mtxr.sqltools`) to browse tables directly from a local VS Code window.

---

## Step-by-Step Dev Environment Setup in VS Code

### Step 1: Create the Environment File (`.env`)
In the project root (`eigenfive/`), create a `.env` file with your database credentials:

```env
POSTGRES_USER=appuser
POSTGRES_PASSWORD=secretpassword
POSTGRES_DB=appdb
```

### Step 2: Start the Dev Containers in VS Code
1. Open the root folder (`eigenfive/`) in **VS Code**.
2. Open the Command Palette:
   - **macOS:** `Cmd + Shift + P`
   - **Windows / Linux:** `Ctrl + Shift + P`
3. Run **Dev Containers: Reopen in Container** (or **Dev Containers: Rebuild Container** if you modified `Dockerfile`, `requirements.txt`, or `package.json`).
4. Docker Compose will build and start `db`, `backend`, and `frontend`, and attach this VS Code window to the **`backend`** container (`/app`).

> **Note:** On the very first launch, VS Code downloads and installs VS Code Server inside the container, which can take 1–2 minutes.

### Step 3: Open a Second VS Code Window for the Frontend
Because `backend` and `frontend` live in separate containers:
1. In VS Code, click the **Docker / Container Tools** icon in the left Activity Bar.
2. Locate **`eigenfive-frontend-1`**, right-click it, and select **Attach Visual Studio Code**.
3. In the newly opened window, open `/app` to edit React components (`src/App.jsx`) and run `npm` commands inside the Node container.

*(Alternatively, you can edit `frontend/` directly in a local VS Code window—changes sync automatically via the `./frontend:/app` bind mount.)*

### Step 4: Connect a Local Database Reader in VS Code (Optional)
1. In a local VS Code window, open the **PostgreSQL** (or **SQLTools**) extension panel.
2. Create a new connection using:
   - **Host:** `localhost`
   - **Port:** `5432`
   - **Database:** `appdb`
   - **Username:** `appuser`
   - **Password:** `secretpassword`
3. Expand `appdb` → `public` → `Tables` to inspect schemas and query rows.

---

## Verifying the Stack

Once all containers are running, verify each layer in order:

1. **Check Container Health:**
   ```bash
   docker compose ps
   ```
   Confirm `db` is `Up (healthy)`, and both `backend` and `frontend` are `Up`.

2. **Test Flask Backend + Database Connection:**
   Open [http://localhost:8000/api/health](http://localhost:8000/api/health) or run:
   ```bash
   curl http://localhost:8000/api/health
   ```
   Expected response: `{"status": "ok", "postgres_version": "PostgreSQL 16..."}`.

3. **Test React Frontend:**
   Open [http://localhost:5173](http://localhost:5173) in your browser and confirm the UI loads and communicates with `http://localhost:8000` without CORS or network errors.

---

## Common Day-to-Day Commands

Run these from a terminal on your host machine:

- **Install a Python dependency:**
  ```bash
  docker compose exec backend pip install <package-name>
  ```
  *(Remember to add it to `backend/requirements.txt` and rebuild later so it persists across image rebuilds.)*

- **Install an npm dependency:**
  ```bash
  docker compose exec frontend npm install <package-name>
  ```

- **Open an interactive PostgreSQL shell:**
  ```bash
  docker compose exec db psql -U appuser -d appdb
  ```

- **View live logs for a specific service:**
  ```bash
  docker compose logs -f backend
  docker compose logs -f frontend
  ```

- **Stop all containers:**
  ```bash
  docker compose down
  ```

- **Reset the database volume (wipes all DB data):**
  ```bash
  docker compose down -v
  ```

---

## Troubleshooting

- **CORS error paired with HTTP `500`:** An unhandled exception in Flask (`500 Internal Server Error`) often lacks CORS headers, causing the browser to report a CORS failure. Run `docker compose logs --tail=50 backend` to inspect the actual Python traceback.
- **Blank white page at `http://localhost:5173`:** Open Browser DevTools (`Cmd + Option + I` / `F12`) → **Console** and check that `frontend/vite.config.js` includes `@vitejs/plugin-react` and `frontend/index.html` points to `/src/main.jsx`.
- **Changes to `requirements.txt` or `package.json` not reflected:** Run **Dev Containers: Rebuild Container** from the VS Code Command Palette (`Cmd/Ctrl + Shift + P`).