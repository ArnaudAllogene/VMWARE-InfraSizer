# VMWARE-InfraSizer
Open-source VMware infrastructure and cluster sizing calculator.


# VMWARE-InfraSizer

Independent browser-based VMware vSphere cluster capacity sizing prototype (V1).

## Usage
Open `index.html` in a browser or enable GitHub Pages from the main branch, root directory. No backend or dependencies are required. Inputs and calculations stay in the browser.

## Features
CPU and RAM sizing, N+0/N+1/N+2 host resilience, compound growth, external shared storage capacity, indicative core licensing, CSV export and print/PDF.

## Calculation model
- Growth factor: (1 + annual growth)^years.
- CPU hosts: ceil(projected vCPU / (physical cores per host × consolidation ratio × target utilization)).
- RAM hosts: ceil(projected RAM / ((host RAM - reserved RAM) × target utilization)).
- Total hosts: max(CPU hosts, RAM hosts, 1) + unavailable hosts.
- Storage: projected logical capacity / reduction ratio × protection factor / target fill ratio.
- Indicative licensed cores: hosts × sockets × max(cores per socket, minimum per socket).

## Limitations
Homogeneous hosts, external shared storage, synthetic defaults. No measured CPU demand, NUMA, IOPS, latency, HCL or vSAN validation. Licensing must be verified against applicable contractual terms. Validate HA admission control and workload placement separately. Prototype pending browser and engineering acceptance tests. Not affiliated with or endorsed by VMware or Broadcom.

## Contributions
Use GitHub Issues to report bugs or propose enhancements. Do not upload confidential customer inventories.
