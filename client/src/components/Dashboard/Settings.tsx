import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Save, Eye, EyeOff, Key, Mail, CreditCard } from "lucide-react";

const settingsSchema = z.object({
  sendgridApiKey: z.string().optional(),
  stripeSecretKey: z.string().optional(),
  stripePublicKey: z.string().optional(),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

interface SystemSetting {
  id: string;
  settingKey: string;
  settingValue: string;
  description: string;
  isEncrypted: boolean;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
}

export default function Settings() {
  const { toast } = useToast();
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});

  const { data: settings, isLoading } = useQuery<SystemSetting[]>({
    queryKey: ["/api/settings"],
  });

  const form = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      sendgridApiKey: "",
      stripeSecretKey: "",
      stripePublicKey: "",
    },
  });

  // Load existing settings into form
  if (settings && !isLoading) {
    const settingsMap = settings.reduce((acc, setting) => {
      acc[setting.settingKey] = setting.settingValue;
      return acc;
    }, {} as Record<string, string>);

    form.reset({
      sendgridApiKey: settingsMap.sendgrid_api_key || "",
      stripeSecretKey: settingsMap.stripe_secret_key || "",
      stripePublicKey: settingsMap.stripe_public_key || "",
    });
  }

  const updateSettingsMutation = useMutation({
    mutationFn: async (data: SettingsFormData) => {
      await apiRequest("PUT", "/api/settings", data);
    },
    onSuccess: () => {
      toast({
        title: "Configurações salvas!",
        description: "As chaves de API foram atualizadas com sucesso.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao salvar",
        description: error.message || "Erro ao atualizar as configurações.",
        variant: "destructive",
      });
    },
  });

  const toggleShowSecret = (key: string) => {
    setShowSecrets(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const onSubmit = (data: SettingsFormData) => {
    updateSettingsMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Carregando configurações...</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded w-1/2"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-sm text-muted-foreground">
        Configure as chaves de API necessárias para o funcionamento completo do sistema.
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* SendGrid Settings */}
        <Card data-testid="sendgrid-settings-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span>SendGrid (Email)</span>
            </CardTitle>
            <CardDescription>
              Configure o SendGrid para envio de emails automáticos como confirmações de eventos e comunicações.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="sendgridApiKey">API Key do SendGrid</Label>
              <div className="relative">
                <Input
                  {...form.register("sendgridApiKey")}
                  type={showSecrets.sendgrid ? "text" : "password"}
                  placeholder="SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="pr-10"
                  data-testid="input-sendgrid-key"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => toggleShowSecret('sendgrid')}
                  data-testid="toggle-sendgrid-visibility"
                >
                  {showSecrets.sendgrid ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Obtenha sua chave em: <a href="https://app.sendgrid.com/settings/api_keys" target="_blank" rel="noopener" className="text-primary hover:underline">SendGrid API Keys</a>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Stripe Settings */}
        <Card data-testid="stripe-settings-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5" />
              <span>Stripe (Pagamentos)</span>
            </CardTitle>
            <CardDescription>
              Configure o Stripe para processar pagamentos de ingressos de eventos e doações.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="stripeSecretKey">Secret Key (Privada)</Label>
              <div className="relative">
                <Input
                  {...form.register("stripeSecretKey")}
                  type={showSecrets.stripeSecret ? "text" : "password"}
                  placeholder="sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="pr-10"
                  data-testid="input-stripe-secret-key"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => toggleShowSecret('stripeSecret')}
                  data-testid="toggle-stripe-secret-visibility"
                >
                  {showSecrets.stripeSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="stripePublicKey">Publishable Key (Pública)</Label>
              <div className="relative">
                <Input
                  {...form.register("stripePublicKey")}
                  type={showSecrets.stripePublic ? "text" : "password"}
                  placeholder="pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="pr-10"
                  data-testid="input-stripe-public-key"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => toggleShowSecret('stripePublic')}
                  data-testid="toggle-stripe-public-visibility"
                >
                  {showSecrets.stripePublic ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Obtenha suas chaves em: <a href="https://dashboard.stripe.com/apikeys" target="_blank" rel="noopener" className="text-primary hover:underline">Stripe Dashboard</a>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <Card>
          <CardContent className="pt-6">
            <Button 
              type="submit" 
              disabled={updateSettingsMutation.isPending}
              className="w-full"
              data-testid="save-settings-button"
            >
              <Save className="w-4 h-4 mr-2" />
              {updateSettingsMutation.isPending ? "Salvando..." : "Salvar Configurações"}
            </Button>
          </CardContent>
        </Card>
      </form>

      {/* Security Notice */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-yellow-800">
            <Key className="w-5 h-5" />
            <span>Segurança</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-yellow-800">
            Todas as chaves de API são armazenadas de forma criptografada no banco de dados.
            Certifique-se de manter essas informações seguras e use apenas chaves de ambiente de teste durante o desenvolvimento.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}