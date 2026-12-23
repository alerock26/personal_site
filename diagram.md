```mermaid
flowchart TD
    %% --- VPC Lordran (us-east-1) ---
    subgraph Lordran [us-east-1]
        direction TB
        VPC01[VPC‑01<br/>10.0.0.0/22]
        subgraph AZ1a[us-east-1a]
            PUB1A[Public‑1a<br/>10.0.0.0/25]
            APP1A[App‑1a<br/>10.0.1.0/25]
            DB1A[DB‑1a<br/>10.0.2.0/25]
        end
        subgraph AZ1b[us-east-1b]
            PUB1B[Public‑1b<br/>10.0.0.128/25]
            APP1B[App‑1b<br/>10.0.1.128/25]
        end
        IGW1[IGW Lordran]
        NAT1[NAT Lordran]
    end

    %% --- VPC Limgrave (us-west-2) ---
    subgraph Limgrave [us-west-2]
        direction TB
        VPC02[VPC‑02<br/>10.0.4.0/22]
        subgraph AZ2a[us-west-2a]
            PUB2A[Public‑2a<br/>10.0.4.0/25]
            APP2A[App‑2a<br/>10.0.5.0/25]
            DB2A[DB‑2a<br/>10.0.6.0/25]
        end
        subgraph AZ2b[us-west-2b]
            PUB2B[Public‑2b<br/>10.0.4.128/25]
            APP2B[App‑2b<br/>10.0.5.128/25]
        end
        IGW2[IGW Limgrave]
        NAT2[NAT Limgrave]
    end

    %% --- VPC Leyndell (eu-west-1) ---
    subgraph Leyndell [eu-west-1]
        direction TB
        VPC03[VPC‑03<br/>10.0.8.0/22]
        subgraph AZ3a[eu-west-1a]
            PUB3A[Public‑3a<br/>10.0.8.0/25]
            APP3A[App‑3a<br/>10.0.9.0/25]
            DB3A[DB‑3a<br/>10.0.10.0/25]
        end
        subgraph AZ3b[eu-west-1b]
            PUB3B[Public‑3b<br/>10.0.8.128/25]
            APP3B[App‑3b<br/>10.0.9.128/25]
        end
        IGW3[IGW Leyndell]
        NAT3[NAT Leyndell]
    end

    %% --- VPC Caelid (ap-southeast-1) ---
    subgraph Caelid [ap-southeast-1]
        direction TB
        VPC04[VPC‑04<br/>10.0.12.0/22]
        subgraph AZ4a[ap-southeast-1a]
            PUB4A[Public‑4a<br/>10.0.12.0/25]
            APP4A[App‑4a<br/>10.0.13.0/25]
            DB4A[DB‑4a<br/>10.0.14.0/25]
        end
        subgraph AZ4b[ap-southeast-1b]
            PUB4B[Public‑4b<br/>10.0.12.128/25]
            APP4B[App‑4b<br/>10.0.13.128/25]
        end
        IGW4[IGW Caelid]
        NAT4[NAT Caelid]
    end

    %% --- VPC Mohgwyn (sa-east-1) ---
    subgraph Mohgwyn [sa-east-1]
        direction TB
        VPC05[VPC‑05<br/>10.0.16.0/22]
        subgraph AZ5a[sa-east-1a]
            PUB5A[Public‑5a<br/>10.0.16.0/25]
            APP5A[App‑5a<br/>10.0.17.0/25]
            DB5A[DB‑5a<br/>10.0.18.0/25]
        end
        subgraph AZ5b[sa-east-1b]
            PUB5B[Public‑5b<br/>10.0.16.128/25]
            APP5B[App‑5b<br/>10.0.17.128/25]
        end
        IGW5[IGW Mohgwyn]
        NAT5[NAT Mohgwyn]
    end

    %% --- Enlaces IGW/NAT ---
    PUB1A --- IGW1
    PUB1B --- IGW1
    PUB1B --- NAT1
    PUB2A --- IGW2
    PUB2B --- IGW2
    PUB2B --- NAT2
    PUB3A --- IGW3
    PUB3B --- IGW3
    PUB3B --- NAT3
    PUB4A --- IGW4
    PUB4B --- IGW4
    PUB4B --- NAT4
    PUB5A --- IGW5
    PUB5B --- IGW5
    PUB5B --- NAT5

    %% --- Estilos de clase ---
    classDef vpc fill:#f9f9f9,stroke:#333,stroke-width:2px;
    classDef pub fill:#c8e6c9,stroke:#2e7d32,stroke-width:2px;
    classDef app fill:#ffccbc,stroke:#c62828,stroke-width:2px;
    classDef db fill:#bbdefb,stroke:#1565c0,stroke-width:2px;
    classDef igw fill:#ffeb3b,stroke:#f9a825,stroke-width:2px;
    classDef nat fill:#ffcc80,stroke:#ef6c00,stroke-width:2px;

    class VPC01,VPC02,VPC03,VPC04,VPC05 vpc;
    class PUB1A,PUB1B,PUB2A,PUB2B,PUB3A,PUB3B,PUB4A,PUB4B,PUB5A,PUB5B pub;
    class APP1A,APP1B,APP2A,APP2B,APP3A,APP3B,APP4A,APP4B,APP5A,APP5B app;
    class DB1A,DB2A,DB3A,DB4A,DB5A db;
    class IGW1,IGW2,IGW3,IGW4,IGW5 igw;
    class NAT1,NAT2,NAT3,NAT4,NAT5 nat;
```
