# Docker Setup para My Return Front

## 📦 Arquivos Criados

- **Dockerfile** - Multi-stage build (Node.js + Nginx)
- **docker-compose.yml** - Orquestração do container
- **nginx.conf** - Configuração do servidor web
- **.dockerignore** - Arquivos a ignorar no build

## 🚀 Como Usar

### Build e execução com Docker Compose

```bash
docker-compose up --build
```

A aplicação estará disponível em: `http://localhost`

### Apenas build (sem execução)

```bash
docker-compose build
```

### Execução sem rebuild

```bash
docker-compose up
```

### Parar os containers

```bash
docker-compose down
```

### Visualizar logs

```bash
docker-compose logs -f app
```

## 🔧 Detalhes da Configuração

### Dockerfile

- **Stage 1 (Builder)**: Node.js 22 Alpine compila a aplicação Angular
- **Stage 2 (Production)**: Nginx Alpine serve a aplicação compilada

### Docker Compose

- **Porta**: 80 (HTTP)
- **Container name**: my-return-front
- **Restart policy**: unless-stopped
- **Health check**: Monitora a saúde da aplicação a cada 30 segundos

### Nginx

- ✅ SPA routing (rewrite para index.html)
- ✅ Compressão GZIP
- ✅ Cache de assets estáticos (1 ano)
- ✅ Headers de segurança
- ✅ Performance otimizada

## 🌐 Variáveis de Ambiente

Se precisar adicionar variáveis de ambiente, edite o `docker-compose.yml`:

```yaml
environment:
  - NODE_ENV=production
  - API_URL=seu_url_aqui
```

## 📝 Desenvolvimento com Docker

Para desenvolvimento com hot-reload, você pode criar um `docker-compose.dev.yml`:

```bash
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up
```

## 🛑 Troubleshooting

### Porta 80 já em uso

Mude a porta no docker-compose.yml:

```yaml
ports:
  - '3000:80' # Acesso em localhost:3000
```

### Clear de cache Docker

```bash
docker-compose down
docker system prune -a
docker-compose up --build
```

### Verificar erro no container

```bash
docker-compose logs app
```
