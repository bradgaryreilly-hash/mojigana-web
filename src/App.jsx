import { useMojiganaApp } from './hooks/useMojiganaApp';
import SelectionView from './components/views/SelectionView';
import QuizView from './components/views/QuizView';
import ResultsView from './components/views/ResultsView';
import SettingsModal from './components/modals/SettingsModal';

/**
 * MojiGana - Version 7.7.3
 * Update: Manual confirm option for typed quiz answers (Enter / Space to submit)
 */
const App = () => {
  const app = useMojiganaApp();

  const shellBg = app.isDark ? 'bg-slate-900' : 'bg-white';
  const pageBg = app.isDark ? 'bg-[#070b09]' : 'bg-[#e8eee9]';

  return (
    <div className={`min-h-screen w-full ${pageBg} flex justify-center selection:bg-emerald-100`}>
      <div
        className={`relative box-border flex h-[100dvh] max-h-[100dvh] min-h-0 w-full max-w-xl flex-col overflow-hidden pt-[env(safe-area-inset-top,0px)] pr-[env(safe-area-inset-right,0px)] pb-[env(safe-area-inset-bottom,0px)] pl-[env(safe-area-inset-left,0px)] shadow-2xl transition-colors duration-300 ${shellBg}`}
      >
        {app.currentView === 'selection' && (
          <SelectionView
            isDark={app.isDark}
            scriptMode={app.scriptMode}
            setScriptMode={app.setScriptMode}
            selectedIds={app.selectedIds}
            setSelectedIds={app.setSelectedIds}
            sessionDuration={app.sessionDuration}
            setSessionDuration={app.setSessionDuration}
            toggleTheme={app.toggleTheme}
            setIsSettingsOpen={app.setIsSettingsOpen}
            startQuiz={app.startQuiz}
            getId={app.getId}
            toggleKana={app.toggleKana}
            toggleRow={app.toggleRow}
            toggleCol={app.toggleCol}
            toggleAllInLayout={app.toggleAllInLayout}
          />
        )}
        {app.currentView === 'quiz' && (
          <QuizView
            isDark={app.isDark}
            isSmartTraining={app.isSmartTraining}
            sessionDuration={app.sessionDuration}
            timeLeft={app.timeLeft}
            isPaused={app.isPaused}
            setIsPaused={app.setIsPaused}
            goToResults={app.goToResults}
            toggleTheme={app.toggleTheme}
            setIsSettingsOpen={app.setIsSettingsOpen}
            showPrev={app.showPrev}
            prevQuizItem={app.prevQuizItem}
            showNext={app.showNext}
            nextQuizItem={app.nextQuizItem}
            currentQuizItem={app.currentQuizItem}
            isCorrect={app.isCorrect}
            isWrong={app.isWrong}
            showingAnswer={app.showingAnswer}
            setShowingAnswer={app.setShowingAnswer}
            isMultipleChoice={app.isMultipleChoice}
            mcRomajiPrompt={app.mcRomajiPrompt}
            quizOptions={app.quizOptions}
            handleInputChange={app.handleInputChange}
            handleQuizInputKeyDown={app.handleQuizInputKeyDown}
            handleQuizInputKeyUp={app.handleQuizInputKeyUp}
            handleQuizInputBeforeInput={app.handleQuizInputBeforeInput}
            manualAnswerConfirm={app.manualAnswerConfirm}
            inputRef={app.inputRef}
            inputValue={app.inputValue}
            isFocused={app.isFocused}
            setIsFocused={app.setIsFocused}
          />
        )}
        {app.currentView === 'results' && (
          <ResultsView
            isDark={app.isDark}
            sessionStats={app.sessionStats}
            getPool={app.getPool}
            sortConfig={app.sortConfig}
            setSortConfig={app.setSortConfig}
            setCurrentView={app.setCurrentView}
          />
        )}
        <SettingsModal
          isDark={app.isDark}
          isSettingsOpen={app.isSettingsOpen}
          setIsSettingsOpen={app.setIsSettingsOpen}
          isMultipleChoice={app.isMultipleChoice}
          setIsMultipleChoice={app.setIsMultipleChoice}
          multipleChoiceCount={app.multipleChoiceCount}
          setMultipleChoiceCount={app.setMultipleChoiceCount}
          mcRomajiPrompt={app.mcRomajiPrompt}
          setMcRomajiPrompt={app.setMcRomajiPrompt}
          isSmartTraining={app.isSmartTraining}
          setIsSmartTraining={app.setIsSmartTraining}
          showPrev={app.showPrev}
          setShowPrev={app.setShowPrev}
          showNext={app.showNext}
          setShowNext={app.setShowNext}
          manualAnswerConfirm={app.manualAnswerConfirm}
          setManualAnswerConfirm={app.setManualAnswerConfirm}
        />
      </div>
    </div>
  );
};

export default App;
