import MDXComponents from '@theme-original/MDXComponents';
import Quiz from '@site/src/components/Quiz';
import Exercise, {Solution} from '@site/src/components/Exercise';
import TradeExample from '@site/src/components/TradeExample';
import Checklist from '@site/src/components/Checklist';
import Figure from '@site/src/components/Figure';
import PriceChart from '@site/src/components/PriceChart';
import ChartChallenge from '@site/src/components/ChartChallenge';
import RiskCalculator from '@site/src/components/RiskCalculator';
import EquityCurveChart from '@site/src/components/EquityCurveChart';
import LessonVisual from '@site/src/components/LessonVisual';

// Composants disponibles dans tous les fichiers Markdown sans import.
export default {
  ...MDXComponents,
  Quiz,
  Exercise,
  Solution,
  TradeExample,
  Checklist,
  Figure,
  PriceChart,
  ChartChallenge,
  RiskCalculator,
  EquityCurveChart,
  LessonVisual,
};
