const StorageManager = {
  _storageKey: 'dns-learning-progress',
  _quizKey: 'dns-learning-quiz-results',
  _visitedKey: 'dns-learning-visited',

  _getDefaultProgress() {
    return {
      masteredRoots: [],
      currentRootIndex: 0,
      lastStudyDate: null
    };
  },

  _validateProgress(data) {
    return (
      data &&
      typeof data === 'object' &&
      Array.isArray(data.masteredRoots) &&
      typeof data.currentRootIndex === 'number'
    );
  },

  getProgress() {
    try {
      const data = localStorage.getItem(this._storageKey);
      if (!data) {
        return this._getDefaultProgress();
      }
      const parsed = JSON.parse(data);
      if (!this._validateProgress(parsed)) {
        console.warn('Invalid progress data, using default');
        return this._getDefaultProgress();
      }
      return parsed;
    } catch (error) {
      console.error('Failed to load progress:', error);
      return this._getDefaultProgress();
    }
  },

  _saveProgress(progress) {
    try {
      localStorage.setItem(this._storageKey, JSON.stringify(progress));
      return true;
    } catch (error) {
      console.error('Failed to save progress:', error);
      return false;
    }
  },

  markRootAsMastered(rootId) {
    const progress = this.getProgress();
    if (!progress.masteredRoots.includes(rootId)) {
      progress.masteredRoots.push(rootId);
      progress.lastStudyDate = new Date().toISOString();
      this._saveProgress(progress);
    }
    return progress;
  },

  unmarkRootAsMastered(rootId) {
    const progress = this.getProgress();
    const index = progress.masteredRoots.indexOf(rootId);
    if (index > -1) {
      progress.masteredRoots.splice(index, 1);
      progress.lastStudyDate = new Date().toISOString();
      this._saveProgress(progress);
    }
    return progress;
  },

  updateProgress(rootIndex) {
    const progress = this.getProgress();
    progress.currentRootIndex = rootIndex;
    progress.lastStudyDate = new Date().toISOString();
    this._saveProgress(progress);
    return progress;
  },

  resetProgress() {
    const defaultProgress = this._getDefaultProgress();
    this._saveProgress(defaultProgress);
    return defaultProgress;
  },

  // 已访问知识点
  getVisitedItems() {
    try {
      const data = localStorage.getItem(this._visitedKey);
      return data ? JSON.parse(data) : [];
    } catch { return []; }
  },

  markItemVisited(itemId) {
    const visited = this.getVisitedItems();
    const id = parseInt(itemId);
    if (!visited.includes(id)) {
      visited.push(id);
      localStorage.setItem(this._visitedKey, JSON.stringify(visited));
    }
  },

  // 测验结果
  getQuizResults() {
    try {
      const data = localStorage.getItem(this._quizKey);
      return data ? JSON.parse(data) : {};
    } catch { return {}; }
  },

  saveQuizResult(itemId, isCorrect) {
    const results = this.getQuizResults();
    const id = parseInt(itemId);
    if (!results[id]) results[id] = [];
    results[id].push({ timestamp: new Date().toISOString(), isCorrect });
    localStorage.setItem(this._quizKey, JSON.stringify(results));
  },

  getQuizStats(itemId) {
    const results = this.getQuizResults();
    if (itemId !== undefined && itemId !== null) {
      const itemResults = results[parseInt(itemId)] || [];
      const correct = itemResults.filter(r => r.isCorrect).length;
      const total = itemResults.length;
      return { correct, total, accuracy: total > 0 ? (correct / total) * 100 : 0 };
    }
    let totalCorrect = 0, totalAttempts = 0;
    Object.values(results).forEach(itemResults => {
      totalAttempts += itemResults.length;
      totalCorrect += itemResults.filter(r => r.isCorrect).length;
    });
    return { correct: totalCorrect, total: totalAttempts, accuracy: totalAttempts > 0 ? (totalCorrect / totalAttempts) * 100 : 0 };
  },

  // 总体统计
  getOverallStats(totalItems) {
    const progress = this.getProgress();
    const masteredCount = progress.masteredRoots.length;
    const visitedCount = this.getVisitedItems().length;
    const quizStats = this.getQuizStats();
    return {
      mastered: masteredCount,
      visited: visitedCount,
      totalItems: totalItems || 0,
      masteredPercentage: totalItems > 0 ? (masteredCount / totalItems) * 100 : 0,
      visitedPercentage: totalItems > 0 ? (visitedCount / totalItems) * 100 : 0,
      quizAccuracy: quizStats.accuracy,
      totalQuizAttempts: quizStats.total,
      lastStudyDate: progress.lastStudyDate
    };
  },

  // 学习建议
  getStudyRecommendations(totalItems) {
    const stats = this.getOverallStats(totalItems);
    const recommendations = [];
    if (stats.masteredPercentage < 25) {
      recommendations.push({ title: '建议使用学习模式', description: '系统学习基础概念，建立云解析DNS知识框架' });
    }
    if (stats.visitedPercentage > 50 && stats.masteredPercentage < 30) {
      recommendations.push({ title: '建议加强复习', description: '使用闪卡模式巩固已学的云解析DNS技术知识' });
    }
    if (stats.quizAccuracy < 70 && stats.totalQuizAttempts > 10) {
      recommendations.push({ title: '建议多做练习', description: '重点练习正确率较低的知识点' });
    }
    if (stats.masteredPercentage > 80) {
      recommendations.push({ title: '考虑深入实践', description: '可以开始实际项目应用或学习更高级的DNS技术' });
    }
    return recommendations;
  },

  // 导出数据
  exportData() {
    return JSON.stringify({
      progress: this.getProgress(),
      quizResults: this.getQuizResults(),
      visitedItems: this.getVisitedItems(),
      exportDate: new Date().toISOString(),
      version: '1.0'
    }, null, 2);
  },

  // 导入数据
  importData(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      if (data.progress) localStorage.setItem(this._storageKey, JSON.stringify(data.progress));
      if (data.quizResults) localStorage.setItem(this._quizKey, JSON.stringify(data.quizResults));
      if (data.visitedItems) localStorage.setItem(this._visitedKey, JSON.stringify(data.visitedItems));
      return true;
    } catch (error) {
      console.error('导入数据失败:', error);
      return false;
    }
  },

  // 清除所有数据
  clearAllData() {
    localStorage.removeItem(this._storageKey);
    localStorage.removeItem(this._quizKey);
    localStorage.removeItem(this._visitedKey);
  }
};

export { StorageManager };
