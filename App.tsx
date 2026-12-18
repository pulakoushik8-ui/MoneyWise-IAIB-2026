/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertTriangle } from 'lucide-react';
import { Header } from './components/Header';
import { MobileNavigation } from './components/MobileNavigation';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/Toast';
import { TransactionModal } from './components/TransactionForm';
import { FinanceProvider, useFinance } from './hooks/useFinance';
import { InvestLabProvider } from './hooks/useInvestLab';
import { Analytics } from './pages/Analytics';
import { Dashboard } from './pages/Dashboard';
import { InvestLab } from './pages/InvestLab';
import { SavingsGoals } from './pages/SavingsGoals';
import { Settings } from './pages/Settings';
import { Transactions } from './pages/Transactions';

function MoneyWiseShell() {
  const {
    activePage,
    setActivePage,
    hasSampleData,
    storageWarning,
    isTransactionModalOpen,
    editingTransaction,
    openAddTransactionModal,
    closeTransactionModal,
    addTransaction,
    updateTransaction,
    toasts,
    dismissToast,
  } = useFinance();

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'goals':
        return <SavingsGoals />;
      case 'analytics':
        return <Analytics />;
      case 'investlab':
        return <InvestLab />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex">
      <Sidebar
        activePage={activePage}
        onSelectPage={setActivePage}
        hasSampleData={hasSampleData}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          activePage={activePage}
          onAddTransaction={openAddTransactionModal}
          hasSampleData={hasSampleData}
        />

        <main className="flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-10">
          <div className="mx-auto max-w-7xl space-y-5">
            {storageWarning && (
              <div
                role="alert"
                className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900"
              >
                <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
                <span>{storageWarning}</span>
              </div>
            )}

            {renderPage()}
          </div>
        </main>
      </div>

      <MobileNavigation activePage={activePage} onSelectPage={setActivePage} />

      <TransactionModal
        isOpen={isTransactionModalOpen}
        editingTransaction={editingTransaction}
        onClose={closeTransactionModal}
        onSave={(payload) => {
          if (editingTransaction) {
            updateTransaction(editingTransaction.id, payload);
          } else {
            addTransaction(payload);
          }
        }}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <InvestLabProvider>
        <MoneyWiseShell />
      </InvestLabProvider>
    </FinanceProvider>
  );
}
