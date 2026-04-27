# User Flow: Cute To-Do List App

```mermaid
graph TD
    A[Launch App / Open Browser] --> B{Local Data Exists?}
    B -->|Yes| C[Load Tasks from LocalStorage]
    B -->|No| D[Show Empty State with Mascot]
    C --> E[View Active Tasks]
    D --> E
    
    E --> F[Click 'Add Task']
    F --> G[Enter Details: Title, Date, Tag, Priority]
    G --> H[Save Task]
    H --> E
    
    E --> I[Click Checkbox on Task]
    I --> J[Trigger Mascot Celebration Animation]
    J --> K[Move Task to Completed Section]
    K --> E
    
    E --> L[Click Delete Icon]
    L --> M[Remove Task from List]
    M --> E
```
