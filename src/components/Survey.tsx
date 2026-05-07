'use client'

import { Model, ITheme } from 'survey-core'
import { Survey } from 'survey-react-ui'
import 'survey-core/survey-core.min.css'
import { json } from '../../data/survey_json.js'
import { themeJson } from '../../data/theme.js'

export default function SurveyComponent() {
  const survey = new Model(json);
  survey.applyTheme(themeJson as ITheme);
  survey.onComplete.add((sender) => {
    console.log(JSON.stringify(sender.data, null, 3));
  });
  return (
    <Survey model={survey} />
  );
}
