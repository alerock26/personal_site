 flowchart TD
       %% --- VPC definitions ---
       subgraph Lordran [us-east-1]
           direction TB
           VPC01[VPC‑01<br/>10.0.0.0/22]
           subgraph AZ1[us-east-1a]
               PUB1A[Public‑1a<br/>10.0.0.0/25]
           end
           subgraph AZ2[us-east-1b]
               PUB1B[Public‑1b<br/>10.0.0.128/25]
           end
           subgraph PRIV1[Private‑App‑1a]
               APP1A[App‑1a<br/>10.0.1.0/25]
           end
           subgraph PRIV2[Private‑App‑1b]
               APP1B[App‑1b<br/>10.0.1.128/25]
           end
           subgraph PRIV3[Private‑Data‑1a]
               DB1A[DB‑1a<br/>10.0.2.0/25]
           end
       end

       subgraph Limgrave [us-west-2]
           direction TB
           VPC02[VPC‑02<br/>10.0.4.0/22]
           subgraph AZ3[us-west-2a]
               PUB2A[Public‑2a<br/>10.0.4.0/25]
           end
           subgraph AZ4[us-west-2b]
               PUB2B[Public‑2b<br/>10.0.4.128/25]
           end
           subgraph PRIV3A[Private‑App‑2a]
               APP2A[App‑2a<br/>10.0.5.0/25]
           end
           subgraph PRIV3B[Private‑App‑2b]
               APP2B[App‑2b<br/>10.0.5.128/25]
           end
           subgraph PRIV3C[Private‑Data‑2a]
               DB2A[DB‑2a<br/>10.0.6.0/25]
           end
       end

       subgraph Leyndell [eu-west-1]
           direction TB
           VPC03[VPC‑03<br/>10.0.8.0/22]
           subgraph AZ5[eu-west-1a]
               PUB3A[Public‑3a<br/>10.0.8.0/25]
           end
           subgraph AZ6[eu-west-1b]
               PUB3B[Public‑3b<br/>10.0.8.128/25]
           end
           subgraph PRIV4A[Private‑App‑3a]
               APP3A[App‑3a<br/>10.0.9.0/25]
           end
           subgraph PRIV4B[Private‑App‑3b]
               APP3B[App‑3b<br/>10.0.9.128/25]
           end
           subgraph PRIV4C[Private‑Data‑3a]
               DB3A[DB‑3a<br/>10.0.10.0/25]
           end
       end

       subgraph Caelid [ap-southeast-1]
           direction TB
           VPC04[VPC‑04<br/>10.0.12.0/22]
           subgraph AZ7[ap-southeast-1a]
               PUB4A[Public‑4a<br/>10.0.12.0/25]
           end
           subgraph AZ8[ap-southeast-1b]
               PUB4B[Public‑4b<br/>10.0.12.128/25]
           end
           subgraph PRIV5A[Private‑App‑4a]
               APP4A[App‑4a<br/>10.0.13.0/25]
           end
           subgraph PRIV5B[Private‑App‑4b]
               APP4B[App‑4b<br/>10.0.13.128/25]
           end
           subgraph PRIV5C[Private‑Data‑4a]
               DB4A[DB‑4a<br/>10.0.14.0/25]
           end
       end

       subgraph Mohgwyn [sa-east-1]
           direction TB
           VPC05[VPC‑05<br/>10.0.16.0/22]
           subgraph AZ9[sa-east-1a]
               PUB5A[Public‑5a<br/>10.0.16.0/25]
           end
           subgraph AZ10[sa-east-1b]
               PUB5B[Public‑5b<br/>10.0.16.128/25]
           end
           subgraph PRIV6A[Private‑App‑5a]
               APP5A[App‑5a<br/>10.0.17.0/25]
           end
           subgraph PRIV6B[Private‑App‑5b]
               APP6B[App‑5b<br/>10.0.17.128/25]
           end
           subgraph PRIV6C[Private‑Data‑5a]
               DB5A[DB‑5a<br/>10.0.18.0/25]
           end
       end

       %% --- Peering / TGW (opcional) ---
       classDef vpc fill:#f9f9f9,stroke:#333,stroke-width:2px;
       class VPC01,VPC02,VPC03,VPC04,VPC05 vpc;

       %% Conexiones entre regiones (ejemplo de TGW)
       classDef tgw fill:#ffeb3b,stroke:#d40,stroke-width:2px,stroke-dasharray: 5 5;
       class VPC01,VPC02,VPC03,VPC04,VPC05 tgw;
