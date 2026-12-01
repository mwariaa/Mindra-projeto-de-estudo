import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function enviarEmail({
  para,
  assunto,
  mensagem,
}: {
  para: string;
  assunto: string;
  mensagem: string;
}) {
  return await resend.emails.send({
    from: "Mindra  <nao-responda@mindraapp.com.br>",
    to: para,
    subject: assunto,
    html: mensagem,
  });
}
  if (error) {
    console.error("[EMAIL] Erro no Resend:", error);
    throw new Error(`Falha ao enviar e-mail: ${error.message}`);
  }

  console.log("[EMAIL] Envio realizado:", data?.id);

  return data;
}
