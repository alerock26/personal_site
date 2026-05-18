# AGENTS.md: Universal Project Instructions

## 1. Project Essence

- **Mission:** 
A personal website that acts as a presentation for my services, a professional system administrator with over 20 years of expericence in the IT
industry. 

- **Target Environment:** 

Web application.
    

## 2. Universal Development Principles

These rules apply to every file created in this repository:

- **DRY (Don't Repeat Yourself):** If logic is used more than twice, abstract it into a reusable function or component.
    
- **KISS (Keep It Simple, Stupid):** Prioritize readable, straightforward code over "clever" one-liners or over-engineering.
    
- **Predictable Naming:**
    
    - Variables: `is_loading`, `user_data` (Clear and descriptive).
        
    - Functions: Use verbs (`calculate_total`, `fetch_records`).
        

- **Single Responsibility:** Every function or class should do **one** thing well.
    

## 3. Communication & Style

- **Language:** All code, comments, and documentation must be in **English**.
    
- **Comments:** Do not comment _what_ the code is doing (the code should be clear enough). Comment _why_ a specific, non-obvious approach was taken.
    
- **Formatting:** Follow standard linting (Prettier for JS/CSS, PEP8 for Python/Django). Use 4-space indentation.
    

## 4. Error Handling & Safety

- **Fail Gracefully:** Never allow the app to crash silently. Use `try/except` blocks in Python and `try/catch` in JS.
    
- **Validation:** Assume all user input is "malicious." Always validate data on the backend, even if it was validated on the frontend.
    
- **Security:** Never hardcode API keys, passwords, or secrets. Use environment variables (`.env`).
    

## 5. AI Interaction Rules

- **Refactoring:** When I ask to "clean up" code, look for opportunities to improve performance and readability.
    
- **Verification:** Before providing a solution, double-check that the suggested libraries are compatible with the current tech stack.
    
- **Incremental Progress:** When building large features, suggest the logic in small, testable chunks rather than one giant block of code.
