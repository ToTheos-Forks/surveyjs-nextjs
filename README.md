# SurveyJS + Next.js Template

A minimal Next.js starter template with [SurveyJS Form Library](https://surveyjs.io/form-library/documentation/overview) — ready to deploy on Vercel in one click.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsurveyjs%2Fsurveyjs-nextjs&demo-title=SurveyJS%20%2B%20Next.js&demo-description=A%20Next.js%20app%20with%20SurveyJS%20Form%20Library&demo-url=https%3A%2F%2Fsurveyjs-nextjs.vercel.app&demo-image=https%3A%2F%2Fraw.githubusercontent.com%2Fsurveyjs%2Fsurveyjs-nextjs%2Fmain%2Fpublic%2Fpreview.png)

## Demo

[Live Demo →](https://surveyjs-nextjs.vercel.app)

![Preview](public/preview.png)

## Quick Start

```bash
git clone https://github.com/surveyjs/surveyjs-nextjs.git
cd surveyjs-nextjs
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
data/
  survey_json.js        # Survey form JSON definition
src/
  app/
    page.tsx            # Home page (renders the survey)
    layout.tsx          # Root layout with header
  components/
    Survey.tsx          # SurveyJS form component
    shared/Header.tsx   # Navigation header
```

## Learn More

- [SurveyJS Form Library Documentation](https://surveyjs.io/form-library/documentation/overview)
- [SurveyJS Examples](https://surveyjs.io/form-library/examples/overview)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Docs](https://vercel.com/docs)