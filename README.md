# Vocal Harmony Generator

This project contains the frontend (React/Vite) and backend (FastAPI/Python) for a Vocal Harmony Generator MVP.

## Architecture

*   **Frontend:** React, TailwindCSS, Framer Motion. Provides a clean, minimal UI for uploading audio and playing back the generated harmonies.
*   **Backend:** Python, FastAPI. Handles audio processing pipeline.
*   **Audio Pipeline:**
    1.  **Vocal Separation:** Demucs (extracts vocals from instrumental).
    2.  **Pitch Detection:** CREPE (highly accurate fundamental frequency estimation).
    3.  **Chord Detection:** Librosa / Essentia.
    4.  **Harmony Generation:** Custom logic to find nearest chord tones above/below the melody.
    5.  **Pitch Shifting:** Rubberband or Librosa.
    6.  **Mixing:** Pydub (adds delay, panning, detuning).

## Running the Backend Locally

1.  Ensure you have Python 3.9+ and `ffmpeg` installed on your system.
2.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
3.  Create a virtual environment and activate it:
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```
4.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
5.  Run the FastAPI server:
    ```bash
    uvicorn main:app --reload --host 0.0.0.0 --port 8000
    ```

## Running the Frontend Locally

1.  Navigate to the root directory.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## Note on MVP Implementation
The Python backend provided in `backend/` contains the architectural skeleton and function definitions for the audio processing pipeline. To make it fully functional, you will need to integrate the specific model weights (like Demucs) and complete the array manipulations for pitch shifting.

The frontend currently simulates the API call with a timeout to demonstrate the UI flow and UX. To connect it to the real backend, update the `handleGenerate` function in `src/App.tsx` to make a `fetch` POST request to `http://localhost:8000/api/generate`.
