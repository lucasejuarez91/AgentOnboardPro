import { CertificateCard } from '../CertificateCard';

export default function CertificateCardExample() {
  return (
    <div className="p-8 max-w-md">
      <CertificateCard
        courseTitle="Seguridad Industrial Básica"
        completionDate="15 de Marzo, 2024"
        score={95}
        certificateId="CERT-2024-SI-00847"
        onDownload={() => console.log('Download certificate')}
        onShare={() => console.log('Share certificate')}
      />
    </div>
  );
}
