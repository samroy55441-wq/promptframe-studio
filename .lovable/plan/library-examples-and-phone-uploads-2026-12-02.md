# Library examples and phone uploads

## Build
- Add the six already-uploaded, openly licensed real photo/video examples to the library, with a matching recreation prompt and a visible source/creator/license credit on every new example.
- Make example cards play video previews and keep the mixed image/video library searchable. Keep the homepage preview focused on the six real examples.
- Add the existing no-signup analyzer to the library page so visitors can choose a photo or video from a phone or computer and copy the resulting prompt. Uploads remain session-only and are not added to public examples.
- Support long phone videos by sampling three frames across the full clip, raising the video file limit to 500 MB, and avoiding sending the original video file to the analysis service.

## Technical details
- Reuse the current `Studio` upload and analysis flow, `LIBRARY` data, and uploaded asset pointers; do not add collections, account requirements, or media storage.
- Add a small test for the video size boundary, then verify the library and upload path at desktop and phone-sized viewports.
