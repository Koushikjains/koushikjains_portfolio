import azure from '@/assets/svg/skills/azure.svg';
import c from '@/assets/svg/skills/c.svg';
import cplusplus from '@/assets/svg/skills/cplusplus.svg';
import datacleaning from '@/assets/svg/skills/datacleaning.svg';
import eda from '@/assets/svg/skills/eda.svg';
import excel from '@/assets/svg/skills/excel.svg';
import gemini from '@/assets/svg/skills/gemini.svg';
import git from '@/assets/svg/skills/git.svg';
import github from '@/assets/svg/skills/github.svg';
import html from '@/assets/svg/skills/html.svg';
import knime from '@/assets/svg/skills/knime.svg';
import kpi from '@/assets/svg/skills/kpi.svg';
import microsoftoffice from '@/assets/svg/skills/microsoftoffice.svg';
import mysql from '@/assets/svg/skills/mysql.svg';
import numpy from '@/assets/svg/skills/numpy.svg';
import openai from '@/assets/svg/skills/openai.svg';
import powerbi from '@/assets/svg/skills/powerbi.svg';
import pycharm from '@/assets/svg/skills/pycharm.svg';
import python from '@/assets/svg/skills/python.svg';
import pytorch from '@/assets/svg/skills/pytorch.svg';
import rag from '@/assets/svg/skills/rag.svg';
import restapi from '@/assets/svg/skills/restapi.svg';
import scikitlearn from '@/assets/svg/skills/scikit-learn.svg';
import sqlite from '@/assets/svg/skills/sqlite.svg';
import tableau from '@/assets/svg/skills/tableau.svg';
import vscode from '@/assets/svg/skills/vscode.svg';

export const skillsImage = (skill) => {
  const skillID = skill.toLowerCase();
  switch (skillID) {
    case 'python':
      return python;
    case 'sql':
      return mysql;
    case 'c':
      return c;
    case 'c++':
      return cplusplus;
    case 'data cleaning':
      return datacleaning;
    case 'data transformation':
      return numpy;
    case 'eda':
      return eda;
    case 'kpi analysis':
      return kpi;
    case 'power bi':
      return powerbi;
    case 'tableau':
      return tableau;
    case 'microsoft excel':
      return excel;
    case 'machine learning':
      return scikitlearn;
    case 'openai api':
      return openai;
    case 'google gemini api':
      return gemini;
    case 'retrieval-augmented generation (rag)':
      return rag;
    case 'mysql':
      return mysql;
    case 'sqlite':
      return sqlite;
    case 'git':
      return git;
    case 'github':
      return github;
    case 'rest api':
      return restapi;
    case 'knime':
      return knime;
    case 'vs code':
      return vscode;
    case 'pycharm':
      return pycharm;
    case 'microsoft office':
      return microsoftoffice;
    case 'html':
      return html;
    default:
      break;
  }
}
