# Data Model (Local Storage State)

```mermaid
erDiagram
    STATE ||--o{ TASK : contains
    STATE {
        string filter "all, active, completed"
        string sortBy "date, priority"
    }
    TASK {
        string id PK
        string title
        boolean completed
        string category
        string priority "low, medium, high"
        datetime dueDate
        datetime createdAt
    }
```
