import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { DollarSign, TrendingUp, TrendingDown, Wallet, Plus, ShieldAlert } from "lucide-react";

export default function Financial() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: currentUser } = useQuery({ queryKey: ["/api/auth/user"] });

  const { data: stats, error: statsError } = useQuery({
    queryKey: ["/api/financial/summary"],
    enabled: !!currentUser && ['admin', 'financial'].includes(currentUser.role),
  });

  const { data: transactions, isLoading, error: transactionsError } = useQuery({
    queryKey: ["/api/transactions"],
    enabled: !!currentUser && ['admin', 'financial'].includes(currentUser.role),
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value || 0);
  };

  const recentTransactions = transactions?.slice(0, 10) || [];

  // Access control
  if (!currentUser || !['admin', 'financial'].includes(currentUser.role)) {
    return (
      <div className="flex items-center justify-center h-64">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <ShieldAlert className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Acesso Restrito</h3>
              <p className="text-muted-foreground">
                Apenas usuários com permissão de Admin ou Financeiro podem acessar esta seção.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando dados financeiros...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Receitas (Mês)</p>
                <p className="text-2xl font-bold text-green-600" data-testid="monthly-income">
                  {formatCurrency(stats?.monthlyRevenue || 0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Despesas (Mês)</p>
                <p className="text-2xl font-bold text-red-600" data-testid="monthly-expenses">
                  {formatCurrency(stats?.monthlyExpenses || 0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Saldo</p>
                <p className="text-2xl font-bold text-primary" data-testid="balance">
                  {formatCurrency(stats?.balance || 0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income Transactions */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-green-600">
                <TrendingUp className="w-5 h-5" />
                Dízimos e Ofertas
              </CardTitle>
              <Button size="sm" className="bg-green-600 hover:bg-green-700" data-testid="button-new-income">
                <Plus className="w-4 h-4 mr-2" />
                Nova Entrada
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions
                .filter((t: any) => t.type === 'income')
                .slice(0, 5)
                .map((transaction: any) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(transaction.transactionDate).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="text-green-600 font-semibold">
                      + {formatCurrency(Number(transaction.amount))}
                    </div>
                  </div>
                )) || (
                <p className="text-muted-foreground text-center py-4">
                  Nenhuma entrada registrada
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Expense Transactions */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-red-600">
                <TrendingDown className="w-5 h-5" />
                Despesas
              </CardTitle>
              <Button size="sm" variant="destructive" data-testid="button-new-expense">
                <Plus className="w-4 h-4 mr-2" />
                Nova Despesa
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions
                .filter((t: any) => t.type === 'expense')
                .slice(0, 5)
                .map((transaction: any) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(transaction.transactionDate).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="text-red-600 font-semibold">
                      - {formatCurrency(Number(transaction.amount))}
                    </div>
                  </div>
                )) || (
                <p className="text-muted-foreground text-center py-4">
                  Nenhuma despesa registrada
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
