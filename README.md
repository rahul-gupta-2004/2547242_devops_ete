# DevOps End-Term Evaluation (ETE) Repository

Monorepo containing DevOps ETE practical implementations, Kubernetes workloads, monitoring configurations, CI/CD workflows, and containerized applications.

## Repository Structure

* `q1a/` - First part of Question 1 implementation
* `q1b/` - Second part of Question 1 implementation
* `q2a/` - Node.js application, Dockerfile, and Kubernetes deployment manifests
* `q2b/` - Application monitoring setup using Prometheus, Alertmanager, and Grafana on a local `kind` cluster
* `q3/` - Node.js and MongoDB application with Dockerfile, Docker Compose networking and persistent storage, and GitHub Actions CI workflow
* `.github/workflows/` - GitHub Actions workflow definitions

## Quick Commands

### Run Q3 Stack with Docker Compose

```bash
cd q3
docker compose up -d
docker compose ps
```

### Deploy and Monitor on Kubernetes (`kind`)

```bash
kubectl get pods -n monitoring
kubectl apply -f q2b/app-and-monitor.yaml
kubectl apply -f q2b/alerts.yaml
```
