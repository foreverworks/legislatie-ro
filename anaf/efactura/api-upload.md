---
kind: "api"
title: "RO e-Factura API: încărcarea unei facturi (upload)"
source: "https://mfinante.gov.ro/ro/web/efactura/informatii-tehnice"
version: ""
file_url: "https://mfinante.gov.ro/static/10/eFactura/upload.html"
file: null
file_sha256: "79d2e812db3ec62712ec677ea39cc74a692f13e8c1d00ef6f274f2d2e2c91d09"
last_modified: "2025-02-03"
observed_at: "2026-12-19"
---

# RO e-Factura API: încărcarea unei facturi (upload)

openapi: 3.0.1
info:
  title: eFactura
  description: Serviciu de upload al facturii
  version: 1.0
tags:
  -
    name: EFacturaUpload
    description: EFactura Upload API
paths:
  /uploadb2c:
    post:
      tags:
        - EFacturaUpload
      operationId: handleRequestb2c
      parameters:
        -
          name: standard
          in: query
          description: Specifica tipul xml-ului ce trebuie transmis. Valorile acceptate sunt UBL, CN, CII sau RASP
          required: true
          schema:
            type: string
          example: UBL
        -
          name: cif
          in: query
          description: Specifica CIF-ul la care va ajunge eroarea in cazul in care nu se poate identifica vanzatorul in XML-ul facturii
          required: true
          schema:
            type: string
          example: 8000000000
        -
          name: extern
          in: query
          description: Folosit doar daca cumparatorul nu este din ROMANIA. Parametrul poate sa lipseasca, iar valoare acceptata este DA
          required: false
          schema:
            type: string
          example: DA
        -
          name: autofactura
          in: query
          description: Folosit doar daca se emite factura de catre beneficiar in numele furnizorului. Parametrul poate sa lipseasca, iar valoare acceptata este DA
          required: false
          schema:
            type: string
          example: DA
        -
          name: executare
          in: query
          description: Folosit de catre organul de executare pentru depunerea facturii in numele debitorului. Parametrul poate sa lipseasca, iar valoare acceptata este DA
          required: false
          schema:
            type: string
          example: DA
      requestBody:
        description: Trebuie atasat un fisier de tip xml
        content:
          */*:
            schema:
              type: string
            examples:
              structura xml pentru UBL:
                summary: UBL
                description: structura xml pentru UBL
                value:
                  <?xml version="1.0" encoding="UTF-8"?>
                  <!--

                      Licensed under European Union Public Licence (EUPL) version 1.2.

                  -->
                  <!-- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  -->
                  <!--                                                                                -->
                  <!--     Note - The purpose is to illustrate a invoice instance with maximum    -->
                  <!--     contents technically (but probably insufficient from business perspective) -->
                  <!--                                                                                -->
                  <!-- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  -->

                  <Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
                    <cbc:UBLVersionID>2.1</cbc:UBLVersionID>
                    <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:efactura.mfinante.ro:CIUS-RO:1.0.0</cbc:CustomizationID>
                    <cbc:ID>6422451356</cbc:ID>
                    <cbc:IssueDate>2022-05-31</cbc:IssueDate>
                    <cbc:DueDate>2022-05-31</cbc:DueDate>
                    <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
                    <cbc:Note>some text for invoice note</cbc:Note>
                    <cbc:DocumentCurrencyCode>RON</cbc:DocumentCurrencyCode>
                    <cac:InvoicePeriod>
                      <cbc:EndDate>2022-05-31</cbc:EndDate>
                    </cac:InvoicePeriod>
                    <cac:AccountingSupplierParty> <!-- BG-4 VÂNZĂTOR -->
                      <cac:Party>
                        <cac:PartyName>
                          <cbc:Name>Seller SRL</cbc:Name>
                        </cac:PartyName>
                        <cac:PostalAddress>
                          <cbc:StreetName>line1</cbc:StreetName>
                          <cbc:CityName>SECTOR1</cbc:CityName>
                          <cbc:PostalZone>013329</cbc:PostalZone>
                          <cbc:CountrySubentity>RO-B</cbc:CountrySubentity>
                          <cac:Country>
                            <cbc:IdentificationCode>RO</cbc:IdentificationCode>
                          </cac:Country>
                        </cac:PostalAddress>
                        <cac:PartyTaxScheme>
                          <cbc:CompanyID>RO1234567890</cbc:CompanyID>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:PartyTaxScheme>
                        <cac:PartyLegalEntity>
                          <cbc:RegistrationName>Seller SRL</cbc:RegistrationName>
                          <cbc:CompanyLegalForm>J40/12345/1998</cbc:CompanyLegalForm>
                        </cac:PartyLegalEntity>
                        <cac:Contact>
                          <cbc:ElectronicMail>mail@seller.com</cbc:ElectronicMail>
                        </cac:Contact>
                      </cac:Party>
                    </cac:AccountingSupplierParty>
                    <cac:AccountingCustomerParty> <!-- BG-7 CUMPĂRĂTOR -->
                      <cac:Party>
                        <cac:PartyIdentification>
                          <cbc:ID>123456</cbc:ID>
                        </cac:PartyIdentification>
                        <cac:PartyName>
                          <cbc:Name>Buyer name</cbc:Name>
                        </cac:PartyName>
                        <cac:PostalAddress>
                          <cbc:StreetName>BD DECEBAL NR 1 ET1</cbc:StreetName>
                          <cbc:CityName>ARAD</cbc:CityName>
                          <cbc:PostalZone>123456</cbc:PostalZone>
                          <cbc:CountrySubentity>RO-AR</cbc:CountrySubentity>
                          <cac:Country>
                            <cbc:IdentificationCode>RO</cbc:IdentificationCode>
                          </cac:Country>
                        </cac:PostalAddress>
                        <cac:PartyTaxScheme>
                          <cbc:CompanyID>RO987456123</cbc:CompanyID>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:PartyTaxScheme>
                        <cac:PartyLegalEntity>
                          <cbc:RegistrationName>Buyer SRL</cbc:RegistrationName>
                          <cbc:CompanyID>J02/321/2010</cbc:CompanyID>
                        </cac:PartyLegalEntity>
                      </cac:Party>
                    </cac:AccountingCustomerParty>
                    <cac:PaymentMeans> <!-- BG-16 INSTRUCŢIUNI DE PLATĂ -->
                      <cbc:PaymentMeansCode>31</cbc:PaymentMeansCode>
                      <cac:PayeeFinancialAccount>
                        <cbc:ID>RO80RNCB0067054355123456</cbc:ID>
                      </cac:PayeeFinancialAccount>
                    </cac:PaymentMeans>
                    <cac:TaxTotal>
                      <cbc:TaxAmount currencyID="RON">6598592.6</cbc:TaxAmount><!-- BT-110/ BT-111 Valoarea totală a TVA a facturii/ Valoarea TVA totală a facturii în moneda de contabilizare-->
                      <cac:TaxSubtotal><!-- BG-23 DETALIEREA TVA -->
                        <cbc:TaxableAmount currencyID="RON">696.12</cbc:TaxableAmount><!-- BT-116 -->
                        <cbc:TaxAmount currencyID="RON">34.79</cbc:TaxAmount><!-- BT-117 -->
                        <cac:TaxCategory>
                          <cbc:ID>S</cbc:ID><!-- BT-118 -->
                          <cbc:Percent>5.00</cbc:Percent><!-- BT-119 -->
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:TaxCategory>
                      </cac:TaxSubtotal>
                      <cac:TaxSubtotal>
                        <cbc:TaxableAmount currencyID="RON">22875.45</cbc:TaxableAmount>
                        <cbc:TaxAmount currencyID="RON">2059.43</cbc:TaxAmount>
                        <cac:TaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>9.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:TaxCategory>
                      </cac:TaxSubtotal>
                      <cac:TaxSubtotal>
                        <cbc:TaxableAmount currencyID="RON">34718412.54</cbc:TaxableAmount>
                        <cbc:TaxAmount currencyID="RON">6596498.38</cbc:TaxAmount>
                        <cac:TaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:TaxCategory>
                      </cac:TaxSubtotal>
                    </cac:TaxTotal>
                    <cac:LegalMonetaryTotal><!-- BG-22 TOTALURI ALE DOCUMENTULUI-->
                      <cbc:LineExtensionAmount currencyID="RON">34741984.11</cbc:LineExtensionAmount><!-- BT-106 Suma valorilor nete ale liniilor facturii -->
                      <cbc:TaxExclusiveAmount currencyID="RON">34741984.11</cbc:TaxExclusiveAmount><!-- BT-109 Valoarea totală a facturii fără TVA -->
                      <cbc:TaxInclusiveAmount currencyID="RON">41340576.71</cbc:TaxInclusiveAmount><!-- BT-112 Valoarea totală a facturii cu TVA -->
                      <cbc:PayableAmount currencyID="RON">41340576.71</cbc:PayableAmount><!-- BT-115 Suma de plată -->
                    </cac:LegalMonetaryTotal>
                    <cac:InvoiceLine>
                      <cbc:ID>1</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">46396.67</cbc:InvoicedQuantity><!-- BT-129 Cantitatea-->
                      <cbc:LineExtensionAmount currencyID="RON">334641.38</cbc:LineExtensionAmount><!-- BT-131 Valoarea neta a liniei -->
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator> <!-- BG-27 deducere -->
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode><!-- BT-140-->
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason><!-- BT-139-->
                        <cbc:Amount currencyID="RON">801.98</cbc:Amount><!-- BT-136-->
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator> <!-- BG-28 taxa suplimnentara -->
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode><!-- BT-145-->
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason><!-- BT-144-->
                        <cbc:Amount currencyID="RON">-19272.48</cbc:Amount><!-- BT-141 Valoarea taxei suplimentare la linia facturii-->
                        <cbc:BaseAmount currencyID="RON">354715.84</cbc:BaseAmount><!-- BT-142 Valoarea de bază a taxei suplimentare la linia facturii-->
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0102</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:CommodityClassification>
                          <cbc:ItemClassificationCode listID="STI">03222000-3</cbc:ItemClassificationCode><!-- BT-158/BT-158-1 Identificatorul clasificării articolului(cod CPV pentru Fructe şi fructe cu coajă”)/ Identificatorul schemei -->
                        </cac:CommodityClassification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.6453</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>2</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">622078.28</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">4289031.25</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">10454.98</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-116445.65</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">4415931.88</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0104</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:CommodityClassification>
                          <cbc:ItemClassificationCode listID="TSP">08055010</cbc:ItemClassificationCode><!-- BT-158/BT-158-1 Identificatorul clasificării articolului(cod Nomenclatura Combinată (EU Combined Nomenclature) pentru Fructe şi fructe cu coajă”)/ Identificatorul schemei -->
                        </cac:CommodityClassification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.0987</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>3</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">94104.55</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">662151.44</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">3589.66</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-19458.05</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">685199.15</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0106</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.2813</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>4</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">3764335.51</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">25444505.23</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">63265.49</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-650523.32</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">26158294.04</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0107</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">6.9490</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>5</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">51772.34</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">379456.48</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">2980.02</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-654.54</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">383091.04</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0108</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.3995</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>6</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">20807.57</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">137685.72</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">757.66</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-4664.27</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">143107.65</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0201</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">6.8777</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>7</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">217932.24</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">1371322.68</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">3662.64</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-41460.64</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">1416445.96</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0203</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">6.4995</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>8</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">137142.39</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">875772.03</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">2305.01</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-26705.29</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">904782.33</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0204</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">6.5974</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>9</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">40993.25</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">282140.46</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">1568.00</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-8434.52</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">292142.98</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0205</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.1266</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>10</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">32676.41</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">105566.28</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">548.95</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-6057.84</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">112173.07</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0330</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">3.4328</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>11</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">2730.01</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">318422.49</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>Vignieta</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0452</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">116.6378</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>12</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">958.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">115615.43</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0454</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">120.6842</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>13</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">125.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">3009.43</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0501</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">24.0754</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>14</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">35.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">13.50</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>Taxa Ulei</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0520</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">0.3857</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>15</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">8875.75</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">52726.75</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0540</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">5.9405</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>16</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">538.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">64490.35</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0541</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">119.8705</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>17</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">17.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">281.13</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0550</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">16.5371</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>18</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">639.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">13339.83</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0552</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">20.8761</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>19</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1084.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">11739.14</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0632</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">10.8295</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>20</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">5.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">20.96</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0640</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">4.1920</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>21</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">9.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">570.37</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0702</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">63.3744</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>22</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">198.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">2662.44</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0710</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">13.4467</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>23</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">36.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">876.06</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0724</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">24.3350</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>24</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">382.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">6304.10</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0810</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">16.5029</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>25</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">18.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">254.65</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0812</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>9.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">14.1472</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>26</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">14.61</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>Mancare</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0820</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">14.6100</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>27</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">2228.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">15754.58</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0824</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>9.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.0712</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>28</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">40.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">606.29</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0830</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">15.1573</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>29</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1242.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">6866.22</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0832</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>9.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">5.5284</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>30</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">64.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">448.73</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0851</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>5.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.0114</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>31</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1359.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">25135.83</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0854</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">18.4958</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>32</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">6.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">247.39</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0856</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>5.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">41.2317</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>33</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">2315.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">10417.50</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>9000</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">4.5000</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>34</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">1.12</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>9008</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">1.1200</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>35</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">15629.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">209892.26</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>9012</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">13.4297</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                  </Invoice>
              structura xml pentru CN:
                summary: CN
                description: structura xml pentru CN
                value:
                  <?xml version="1.0" encoding="UTF-8"?>
                  <!--

                      Licensed under European Union Public Licence (EUPL) version 1.2.

                  -->
                  <!-- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  -->
                  <!--                                                                                -->
                  <!--     Note - The purpose is to illustrate a credit note instance with minimum    -->
                  <!--     contents technically (but probably insufficient from business perspective) -->
                  <!--                                                                                -->
                  <!-- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  -->

                  <CreditNote
                      xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
                      xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
                      xmlns="urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2">

                      <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:efactura.mfinante.ro:CIUS-RO:1.0.0</cbc:CustomizationID>
                      <cbc:ID>2018-112</cbc:ID>
                      <cbc:IssueDate>2018-07-31</cbc:IssueDate>
                      <cbc:CreditNoteTypeCode>381</cbc:CreditNoteTypeCode>
                      <cbc:DocumentCurrencyCode>SEK</cbc:DocumentCurrencyCode>
                      <cbc:TaxCurrencyCode>RON</cbc:TaxCurrencyCode>
                      <cbc:BuyerReference>ACE22</cbc:BuyerReference>

                      <cac:AccountingSupplierParty>
                          <cac:Party>
                              <cbc:EndpointID schemeID="0007">1234512345</cbc:EndpointID>
                              <cac:PostalAddress>
                                  <cbc:StreetName>line1</cbc:StreetName>
                                  <cbc:CityName>SECTOR1</cbc:CityName>
                                  <cbc:PostalZone>013329</cbc:PostalZone>
                                  <cbc:CountrySubentity>RO-B</cbc:CountrySubentity>
                                  <cac:Country>
                                      <cbc:IdentificationCode>RO</cbc:IdentificationCode>
                                  </cac:Country>
                              </cac:PostalAddress>
                              <cac:PartyTaxScheme>
                                  <cbc:CompanyID>SE123451234501</cbc:CompanyID>
                                  <cac:TaxScheme>
                                      <cbc:ID>VAT</cbc:ID>
                                  </cac:TaxScheme>
                              </cac:PartyTaxScheme>
                              <cac:PartyLegalEntity>
                                  <cbc:RegistrationName>Säljbolaget AB</cbc:RegistrationName>
                              </cac:PartyLegalEntity>
                          </cac:Party>
                      </cac:AccountingSupplierParty>

                      <cac:AccountingCustomerParty>
                          <cac:Party>
                              <cbc:EndpointID schemeID="0007">9876543210</cbc:EndpointID>
                              <cac:PostalAddress>
                                  <cbc:StreetName>BD DECEBAL NR 1 ET1</cbc:StreetName>
                                  <cbc:CityName>ARAD</cbc:CityName>
                                  <cbc:PostalZone>123456</cbc:PostalZone>
                                  <cbc:CountrySubentity>RO-AR</cbc:CountrySubentity>
                                  <cac:Country>
                                      <cbc:IdentificationCode>RO</cbc:IdentificationCode>
                                  </cac:Country>
                              </cac:PostalAddress>
                              <cac:PartyLegalEntity>
                                  <cbc:RegistrationName>Centrala Inköps Handelsbolag</cbc:RegistrationName>
                              </cac:PartyLegalEntity>
                          </cac:Party>
                      </cac:AccountingCustomerParty>

                      <cac:TaxTotal>
                          <cbc:TaxAmount currencyID="SEK">100</cbc:TaxAmount>
                          <cac:TaxSubtotal>
                              <cbc:TaxableAmount currencyID="SEK">400</cbc:TaxableAmount>
                              <cbc:TaxAmount currencyID="SEK">100</cbc:TaxAmount>
                              <cac:TaxCategory>
                                  <cbc:ID>S</cbc:ID>
                                  <cbc:Percent>25</cbc:Percent>
                                  <cac:TaxScheme>
                                      <cbc:ID>VAT</cbc:ID>
                                  </cac:TaxScheme>
                              </cac:TaxCategory>
                          </cac:TaxSubtotal>
                      </cac:TaxTotal>

                      <cac:TaxTotal>
                          <cbc:TaxAmount currencyID="RON">249</cbc:TaxAmount>
                      </cac:TaxTotal>

                      <cac:LegalMonetaryTotal>
                          <cbc:LineExtensionAmount currencyID="SEK">400</cbc:LineExtensionAmount>
                          <cbc:TaxExclusiveAmount currencyID="SEK">400</cbc:TaxExclusiveAmount>
                          <cbc:TaxInclusiveAmount currencyID="SEK">500</cbc:TaxInclusiveAmount>
                          <cbc:PayableAmount currencyID="SEK">500</cbc:PayableAmount>
                      </cac:LegalMonetaryTotal>

                      <cac:CreditNoteLine>
                          <cbc:ID>1</cbc:ID>
                          <cbc:CreditedQuantity unitCode="MON">1</cbc:CreditedQuantity>
                          <cbc:LineExtensionAmount currencyID="SEK">400</cbc:LineExtensionAmount>
                          <cac:Item>
                              <cbc:Name>Service fee</cbc:Name>
                              <cac:ClassifiedTaxCategory>
                                  <cbc:ID>S</cbc:ID>
                                  <cbc:Percent>25</cbc:Percent>
                                  <cac:TaxScheme>
                                      <cbc:ID>VAT</cbc:ID>
                                  </cac:TaxScheme>
                              </cac:ClassifiedTaxCategory>
                          </cac:Item>
                          <cac:Price>
                              <cbc:PriceAmount currencyID="SEK">400</cbc:PriceAmount>
                          </cac:Price>
                      </cac:CreditNoteLine>

                  </CreditNote>
              structura xml pentru CII:
                summary: CII
                description: structura xml pentru CII
                value:
                  <?xml version="1.0" encoding="utf-8"?>
                  <!--

                      Licensed under European Union Public Licence (EUPL) version 1.2.

                  -->
                  <!-- XML instance generated by Andreas Pelekies -->
                  <!-- Example 3: Subscription for EN16931 -->
                  <!-- Timestamp: 2017-08-24 00:00:00 +0200 -->
                  <rsm:CrossIndustryInvoice xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                      xmlns:qdt="urn:un:unece:uncefact:data:standard:QualifiedDataType:100"
                      xmlns:udt="urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100"
                      xmlns:rsm="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100"
                      xmlns:ram="urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100">
                      <rsm:ExchangedDocumentContext>
                          <ram:GuidelineSpecifiedDocumentContextParameter>
                              <ram:ID>urn:cen.eu:en16931:2017</ram:ID>
                          </ram:GuidelineSpecifiedDocumentContextParameter>
                      </rsm:ExchangedDocumentContext>
                      <rsm:ExchangedDocument>
                          <ram:ID>TOSL108</ram:ID>
                          <ram:TypeCode>380</ram:TypeCode>
                          <ram:IssueDateTime>
                              <udt:DateTimeString format="102">20130410</udt:DateTimeString>
                          </ram:IssueDateTime>
                          <ram:IncludedNote>
                              <ram:Content>Contract was established through our website</ram:Content>
                          </ram:IncludedNote>
                      </rsm:ExchangedDocument>
                      <rsm:SupplyChainTradeTransaction>
                          <ram:IncludedSupplyChainTradeLineItem>
                              <ram:AssociatedDocumentLineDocument>
                                  <ram:LineID>1</ram:LineID>
                              </ram:AssociatedDocumentLineDocument>
                              <ram:SpecifiedTradeProduct>
                                  <ram:Name>Paper subscription</ram:Name>
                                  <ram:Description>Subscription fee 1st quarter</ram:Description>
                              </ram:SpecifiedTradeProduct>
                              <ram:SpecifiedLineTradeAgreement>
                                  <ram:NetPriceProductTradePrice>
                                      <ram:ChargeAmount>800</ram:ChargeAmount>
                                  </ram:NetPriceProductTradePrice>
                              </ram:SpecifiedLineTradeAgreement>
                              <ram:SpecifiedLineTradeDelivery>
                                  <ram:BilledQuantity unitCode="C62">1</ram:BilledQuantity>
                              </ram:SpecifiedLineTradeDelivery>
                              <ram:SpecifiedLineTradeSettlement>
                                  <ram:ApplicableTradeTax>
                                      <ram:TypeCode>VAT</ram:TypeCode>
                                      <ram:CategoryCode>S</ram:CategoryCode>
                                      <ram:RateApplicablePercent>25</ram:RateApplicablePercent>
                                  </ram:ApplicableTradeTax>
                                  <ram:SpecifiedTradeSettlementLineMonetarySummation>
                                      <ram:LineTotalAmount>800</ram:LineTotalAmount>
                                  </ram:SpecifiedTradeSettlementLineMonetarySummation>
                              </ram:SpecifiedLineTradeSettlement>
                          </ram:IncludedSupplyChainTradeLineItem>
                          <ram:ApplicableHeaderTradeAgreement>
                              <ram:SellerTradeParty>
                                  <ram:Name>SubscriptionSeller</ram:Name>
                                  <ram:SpecifiedLegalOrganization>
                                      <ram:ID>DK16356706</ram:ID>
                                  </ram:SpecifiedLegalOrganization>
                                  <ram:DefinedTradeContact>
                                      <ram:EmailURIUniversalCommunication>
                                          <ram:URIID>antonio@SubscriptionsSeller.dk</ram:URIID>
                                      </ram:EmailURIUniversalCommunication>
                                  </ram:DefinedTradeContact>
                                  <ram:PostalTradeAddress>
                                      <ram:PostcodeCode>54321</ram:PostcodeCode>
                                      <ram:LineOne>Main street 2, Building 4</ram:LineOne>
                                      <ram:CityName>Big city</ram:CityName>
                                      <ram:CountryID>DK</ram:CountryID>
                                  </ram:PostalTradeAddress>
                                  <ram:SpecifiedTaxRegistration>
                                      <ram:ID schemeID="VA">DK16356706</ram:ID>
                                  </ram:SpecifiedTaxRegistration>
                              </ram:SellerTradeParty>
                              <ram:BuyerTradeParty>
                                  <ram:GlobalID schemeID="0088">5790000435975</ram:GlobalID>
                                  <ram:Name>Buyercompany ltd</ram:Name>
                                  <ram:PostalTradeAddress>
                                      <ram:PostcodeCode>101</ram:PostcodeCode>
                                      <ram:LineOne>Anystreet, Building 1</ram:LineOne>
                                      <ram:CityName>Anytown</ram:CityName>
                                      <ram:CountryID>DK</ram:CountryID>
                                  </ram:PostalTradeAddress>
                              </ram:BuyerTradeParty>
                              <ram:ContractReferencedDocument>
                                  <ram:IssuerAssignedID>SUBSCR571</ram:IssuerAssignedID>
                              </ram:ContractReferencedDocument>
                          </ram:ApplicableHeaderTradeAgreement>
                          <ram:ApplicableHeaderTradeDelivery/>
                          <ram:ApplicableHeaderTradeSettlement>
                              <ram:PaymentReference>Payref1</ram:PaymentReference>
                              <ram:InvoiceCurrencyCode>DKK</ram:InvoiceCurrencyCode>
                              <ram:SpecifiedTradeSettlementPaymentMeans>
                                  <ram:TypeCode>30</ram:TypeCode>
                                  <ram:PayeePartyCreditorFinancialAccount>
                                      <ram:IBANID>DK1212341234123412</ram:IBANID>
                                  </ram:PayeePartyCreditorFinancialAccount>
                              </ram:SpecifiedTradeSettlementPaymentMeans>
                              <ram:SpecifiedTradeSettlementPaymentMeans>
                                  <ram:TypeCode>30</ram:TypeCode>
                                  <ram:PayeePartyCreditorFinancialAccount>
                                      <ram:IBANID>DK1212341234123412</ram:IBANID>
                                  </ram:PayeePartyCreditorFinancialAccount>
                              </ram:SpecifiedTradeSettlementPaymentMeans>
                              <ram:ApplicableTradeTax>
                                  <ram:CalculatedAmount>225</ram:CalculatedAmount>
                                  <ram:TypeCode>VAT</ram:TypeCode>
                                  <ram:BasisAmount>900</ram:BasisAmount>
                                  <ram:CategoryCode>S</ram:CategoryCode>
                                  <ram:RateApplicablePercent>25</ram:RateApplicablePercent>
                              </ram:ApplicableTradeTax>
                              <ram:BillingSpecifiedPeriod>
                                  <ram:StartDateTime>
                                      <udt:DateTimeString format="102">20130101</udt:DateTimeString>
                                  </ram:StartDateTime>
                                  <ram:EndDateTime>
                                      <udt:DateTimeString format="102">20130401</udt:DateTimeString>
                                  </ram:EndDateTime>
                              </ram:BillingSpecifiedPeriod>
                              <ram:SpecifiedTradeAllowanceCharge>
                                  <ram:ChargeIndicator>
                                      <udt:Indicator>true</udt:Indicator>
                                  </ram:ChargeIndicator>
                                  <ram:ActualAmount>100</ram:ActualAmount>
                                  <ram:ReasonCode>AA</ram:ReasonCode>
                                  <ram:Reason>Freight charge</ram:Reason>
                                  <ram:CategoryTradeTax>
                                      <ram:TypeCode>VAT</ram:TypeCode>
                                      <ram:CategoryCode>S</ram:CategoryCode>
                                      <ram:RateApplicablePercent>25</ram:RateApplicablePercent>
                                  </ram:CategoryTradeTax>
                              </ram:SpecifiedTradeAllowanceCharge>
                              <ram:SpecifiedTradePaymentTerms>
                                  <ram:DueDateDateTime><udt:DateTimeString format="102">20130510</udt:DateTimeString></ram:DueDateDateTime>
                              </ram:SpecifiedTradePaymentTerms>
                              <ram:SpecifiedTradeSettlementHeaderMonetarySummation>
                                  <ram:LineTotalAmount>800</ram:LineTotalAmount>
                                  <ram:ChargeTotalAmount>100</ram:ChargeTotalAmount>
                                  <ram:TaxBasisTotalAmount>900</ram:TaxBasisTotalAmount>
                                  <ram:TaxTotalAmount currencyID="DKK">225</ram:TaxTotalAmount>
                                  <ram:GrandTotalAmount>1125</ram:GrandTotalAmount>
                                  <ram:DuePayableAmount>1125</ram:DuePayableAmount>
                              </ram:SpecifiedTradeSettlementHeaderMonetarySummation>
                          </ram:ApplicableHeaderTradeSettlement>
                      </rsm:SupplyChainTradeTransaction>
                  </rsm:CrossIndustryInvoice>
              structura xml pentru RASP:
                summary: RASP
                description: structura xml pentru RASP
                value:
                  <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                  <header xmlns="mfp:anaf:dgti:spv:reqMesaj:v1" index_incarcare="191823" message="mesaj de test, standard RASP"/>
        required: true
      responses:
        200:
          description: Operatie realizata cu succes
          content:
            application/xml:
              schema:
                $ref: #/components/schemas/Header
              examples:
                factura a fost incarcata cu succes:
                  summary: depunere cu succes
                  description: factura a fost incarcata cu succes
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202108051140" ExecutionStatus="0" index_incarcare="3828"/>
                nu a fost specificat un standard bun:
                  summary: standard invalid
                  description: nu a fost specificat un standard bun
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202108051144" ExecutionStatus="1">
                        <Errors errorMessage="Valorile acceptate pentru parametrul standard sunt UBL, CN, CII sau RASP"/>
                    </header>
                marimea fisierului estre prea mare:
                  summary: dimensiune fisier prea mare
                  description: marimea fisierului estre prea mare
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202108051144" ExecutionStatus="1">
                        <Errors errorMessage="Marime fisier transmis mai mare de 10 MB."/>
                    </header>
                cif-ul trebuie sa fie numeric:
                  summary: cif invalid
                  description: cif-ul trebuie sa fie numeric
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202210121019" ExecutionStatus="1">
                        <Errors errorMessage="CIF introdus= 123a nu este un numar"/>
                    </header>
                nu aveti dreptul de incarcare:
                  summary: lispsa drepturi
                  description: nu aveti dreptul de incarcare
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202210121036" ExecutionStatus="1">
                        <Errors errorMessage="Nu exista niciun CIF pentru care sa aveti drept in SPV"/>
                    </header>
                nu aveti dreptul de incarcare pentru cif-ul specificat in request:
                  summary: lispsa drepturi cif
                  description: nu aveti dreptul de incarcare pentru cif-ul specificat in request
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202210121034" ExecutionStatus="1">
                        <Errors errorMessage="Nu aveti drept in SPV pentru CIF=1234"/>
                    </header>
                fisierul transmis nu respecta structura UBL sau CII:
                  summary: fisier transmis invalid
                  description: fisierul transmis nu respecta structura UBL sau CII
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202108051144" ExecutionStatus="1">
                        <Errors errorMessage="Fisierul transmis nu este valid. org.xml.sax.SAXParseException; lineNumber: 15; columnNumber: 155; cvc-elt.1.a: Cannot find the declaration of element 'Invoice1'. "/>
                    </header>
                parametrul extern este completat dar este invalid:
                  summary: parametrul extern invalid
                  description: parametrul extern este completat dar este invalid
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202407041615" ExecutionStatus="1">
                        <Errors errorMessage="Daca parametrul extern trebuie completat, valoarea acceptata este DA"/>
                    </header>
                parametrul autofactura este completat dar este invalid:
                  summary: parametrul autofactura invalid
                  description: parametrul autofactura este completat dar este invalid
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202401260957" ExecutionStatus="1">
                        <Errors errorMessage="Daca parametrul autofacturare trebuie completat, valoarea acceptata este DA"/>
                    </header>
                parametrul executare este completat dar este invalid:
                  summary: parametrul executare invalid
                  description: parametrul executare este completat dar este invalid
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202408041615" ExecutionStatus="1">
                        <Errors errorMessage="Daca parametrul executare trebuie completat, valoarea acceptata este DA"/>
                    </header>
                parametrul executare este completat dar cif-ul nu este inregistrat in Registrul RO e-Factura executari silite:
                  summary: parametrul executare=DA, cif nu apare in Registrul RO e-Factura executari silite
                  description: parametrul executare este completat dar cif-ul nu este inregistrat in Registrul RO e-Factura executari silite
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202408071704" ExecutionStatus="1">
                        <Errors errorMessage="CIF introdus= 1234 nu este inregistrat in Registrul RO e-Factura executari silite"/>
                    </header>
                a fost atinsa limita de apeluri zilnice:
                  summary: limita apeluri zilnice atinsa
                  description: a fost atinsa limita de apeluri zilnice
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202401260957" ExecutionStatus="1">
                        <Errors errorMessage="S-au incarcat deja 1000 de mesaje de tip RASP pentru cui=1234 in cursul zilei"/>
                    </header>
                eroare tehnica:
                  summary: eroare tehnica
                  description: eroare tehnica
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202210121034" ExecutionStatus="1">
                        <Errors errorMessage="A aparut o eroare tehnica. Cod: XXX"/>
                    </header>
        400:
          description: Solicitare incorecta
          content:
            application/json:
              schema:
                $ref: #/components/schemas/CustomErrorMessage
              examples:
                nu ati atasat nimic in request body:
                  summary: lipsa request body
                  description: nu ati atasat nimic in request body
                  value:
                    timestamp: 05-08-2021 12:04:01
                    status: 400
                    error: Bad Request
                    message: Trebuie sa aveti atasat in request un fisier de tip xml
                nu ati completat parametrul standard sau cif:
                  summary: lipsa parametrii standard sau cif
                  description: nu ati completat parametrul standard sau cif
                  value:
                    timestamp: 05-08-2021 12:04:01
                    status: 400
                    error: Bad Request
                    message: Parametrii standard si cif sunt obligatorii
        500:
          description: Internal Server Error
          content:
            */*:
              schema:
                $ref: #/components/schemas/CustomErrorMessage
  /upload:
    post:
      tags:
        - EFacturaUpload
      operationId: handleRequest
      parameters:
        -
          name: standard
          in: query
          description: Specifica tipul xml-ului ce trebuie transmis. Valorile acceptate sunt UBL, CN, CII sau RASP
          required: true
          schema:
            type: string
          example: UBL
        -
          name: cif
          in: query
          description: Specifica CIF-ul la care va ajunge eroarea in cazul in care nu se poate identifica vanzatorul in XML-ul facturii
          required: true
          schema:
            type: string
          example: 8000000000
        -
          name: extern
          in: query
          description: Folosit doar daca cumparatorul nu este din ROMANIA. Parametrul poate sa lipseasca, iar valoare acceptata este DA
          required: false
          schema:
            type: string
          example: DA
        -
          name: autofactura
          in: query
          description: Folosit doar daca se emite factura de catre beneficiar in numele furnizorului. Parametrul poate sa lipseasca, iar valoare acceptata este DA
          required: false
          schema:
            type: string
          example: DA
        -
          name: executare
          in: query
          description: Folosit de catre organul de executare pentru depunerea facturii in numele debitorului. Parametrul poate sa lipseasca, iar valoare acceptata este DA
          required: false
          schema:
            type: string
          example: DA
      requestBody:
        description: Trebuie atasat un fisier de tip xml
        content:
          */*:
            schema:
              type: string
            examples:
              structura xml pentru UBL:
                summary: UBL
                description: structura xml pentru UBL
                value:
                  <?xml version="1.0" encoding="UTF-8"?>
                  <!--

                      Licensed under European Union Public Licence (EUPL) version 1.2.

                  -->
                  <!-- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  -->
                  <!--                                                                                -->
                  <!--     Note - The purpose is to illustrate a invoice instance with maximum    -->
                  <!--     contents technically (but probably insufficient from business perspective) -->
                  <!--                                                                                -->
                  <!-- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  -->

                  <Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
                    <cbc:UBLVersionID>2.1</cbc:UBLVersionID>
                    <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:efactura.mfinante.ro:CIUS-RO:1.0.0</cbc:CustomizationID>
                    <cbc:ID>6422451356</cbc:ID>
                    <cbc:IssueDate>2022-05-31</cbc:IssueDate>
                    <cbc:DueDate>2022-05-31</cbc:DueDate>
                    <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
                    <cbc:Note>some text for invoice note</cbc:Note>
                    <cbc:DocumentCurrencyCode>RON</cbc:DocumentCurrencyCode>
                    <cac:InvoicePeriod>
                      <cbc:EndDate>2022-05-31</cbc:EndDate>
                    </cac:InvoicePeriod>
                    <cac:AccountingSupplierParty> <!-- BG-4 VÂNZĂTOR -->
                      <cac:Party>
                        <cac:PartyName>
                          <cbc:Name>Seller SRL</cbc:Name>
                        </cac:PartyName>
                        <cac:PostalAddress>
                          <cbc:StreetName>line1</cbc:StreetName>
                          <cbc:CityName>SECTOR1</cbc:CityName>
                          <cbc:PostalZone>013329</cbc:PostalZone>
                          <cbc:CountrySubentity>RO-B</cbc:CountrySubentity>
                          <cac:Country>
                            <cbc:IdentificationCode>RO</cbc:IdentificationCode>
                          </cac:Country>
                        </cac:PostalAddress>
                        <cac:PartyTaxScheme>
                          <cbc:CompanyID>RO1234567890</cbc:CompanyID>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:PartyTaxScheme>
                        <cac:PartyLegalEntity>
                          <cbc:RegistrationName>Seller SRL</cbc:RegistrationName>
                          <cbc:CompanyLegalForm>J40/12345/1998</cbc:CompanyLegalForm>
                        </cac:PartyLegalEntity>
                        <cac:Contact>
                          <cbc:ElectronicMail>mail@seller.com</cbc:ElectronicMail>
                        </cac:Contact>
                      </cac:Party>
                    </cac:AccountingSupplierParty>
                    <cac:AccountingCustomerParty> <!-- BG-7 CUMPĂRĂTOR -->
                      <cac:Party>
                        <cac:PartyIdentification>
                          <cbc:ID>123456</cbc:ID>
                        </cac:PartyIdentification>
                        <cac:PartyName>
                          <cbc:Name>Buyer name</cbc:Name>
                        </cac:PartyName>
                        <cac:PostalAddress>
                          <cbc:StreetName>BD DECEBAL NR 1 ET1</cbc:StreetName>
                          <cbc:CityName>ARAD</cbc:CityName>
                          <cbc:PostalZone>123456</cbc:PostalZone>
                          <cbc:CountrySubentity>RO-AR</cbc:CountrySubentity>
                          <cac:Country>
                            <cbc:IdentificationCode>RO</cbc:IdentificationCode>
                          </cac:Country>
                        </cac:PostalAddress>
                        <cac:PartyTaxScheme>
                          <cbc:CompanyID>RO987456123</cbc:CompanyID>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:PartyTaxScheme>
                        <cac:PartyLegalEntity>
                          <cbc:RegistrationName>Buyer SRL</cbc:RegistrationName>
                          <cbc:CompanyID>J02/321/2010</cbc:CompanyID>
                        </cac:PartyLegalEntity>
                      </cac:Party>
                    </cac:AccountingCustomerParty>
                    <cac:PaymentMeans> <!-- BG-16 INSTRUCŢIUNI DE PLATĂ -->
                      <cbc:PaymentMeansCode>31</cbc:PaymentMeansCode>
                      <cac:PayeeFinancialAccount>
                        <cbc:ID>RO80RNCB0067054355123456</cbc:ID>
                      </cac:PayeeFinancialAccount>
                    </cac:PaymentMeans>
                    <cac:TaxTotal>
                      <cbc:TaxAmount currencyID="RON">6598592.6</cbc:TaxAmount><!-- BT-110/ BT-111 Valoarea totală a TVA a facturii/ Valoarea TVA totală a facturii în moneda de contabilizare-->
                      <cac:TaxSubtotal><!-- BG-23 DETALIEREA TVA -->
                        <cbc:TaxableAmount currencyID="RON">696.12</cbc:TaxableAmount><!-- BT-116 -->
                        <cbc:TaxAmount currencyID="RON">34.79</cbc:TaxAmount><!-- BT-117 -->
                        <cac:TaxCategory>
                          <cbc:ID>S</cbc:ID><!-- BT-118 -->
                          <cbc:Percent>5.00</cbc:Percent><!-- BT-119 -->
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:TaxCategory>
                      </cac:TaxSubtotal>
                      <cac:TaxSubtotal>
                        <cbc:TaxableAmount currencyID="RON">22875.45</cbc:TaxableAmount>
                        <cbc:TaxAmount currencyID="RON">2059.43</cbc:TaxAmount>
                        <cac:TaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>9.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:TaxCategory>
                      </cac:TaxSubtotal>
                      <cac:TaxSubtotal>
                        <cbc:TaxableAmount currencyID="RON">34718412.54</cbc:TaxableAmount>
                        <cbc:TaxAmount currencyID="RON">6596498.38</cbc:TaxAmount>
                        <cac:TaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:TaxCategory>
                      </cac:TaxSubtotal>
                    </cac:TaxTotal>
                    <cac:LegalMonetaryTotal><!-- BG-22 TOTALURI ALE DOCUMENTULUI-->
                      <cbc:LineExtensionAmount currencyID="RON">34741984.11</cbc:LineExtensionAmount><!-- BT-106 Suma valorilor nete ale liniilor facturii -->
                      <cbc:TaxExclusiveAmount currencyID="RON">34741984.11</cbc:TaxExclusiveAmount><!-- BT-109 Valoarea totală a facturii fără TVA -->
                      <cbc:TaxInclusiveAmount currencyID="RON">41340576.71</cbc:TaxInclusiveAmount><!-- BT-112 Valoarea totală a facturii cu TVA -->
                      <cbc:PayableAmount currencyID="RON">41340576.71</cbc:PayableAmount><!-- BT-115 Suma de plată -->
                    </cac:LegalMonetaryTotal>
                    <cac:InvoiceLine>
                      <cbc:ID>1</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">46396.67</cbc:InvoicedQuantity><!-- BT-129 Cantitatea-->
                      <cbc:LineExtensionAmount currencyID="RON">334641.38</cbc:LineExtensionAmount><!-- BT-131 Valoarea neta a liniei -->
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator> <!-- BG-27 deducere -->
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode><!-- BT-140-->
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason><!-- BT-139-->
                        <cbc:Amount currencyID="RON">801.98</cbc:Amount><!-- BT-136-->
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator> <!-- BG-28 taxa suplimnentara -->
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode><!-- BT-145-->
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason><!-- BT-144-->
                        <cbc:Amount currencyID="RON">-19272.48</cbc:Amount><!-- BT-141 Valoarea taxei suplimentare la linia facturii-->
                        <cbc:BaseAmount currencyID="RON">354715.84</cbc:BaseAmount><!-- BT-142 Valoarea de bază a taxei suplimentare la linia facturii-->
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0102</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:CommodityClassification>
                          <cbc:ItemClassificationCode listID="STI">03222000-3</cbc:ItemClassificationCode><!-- BT-158/BT-158-1 Identificatorul clasificării articolului(cod CPV pentru Fructe şi fructe cu coajă”)/ Identificatorul schemei -->
                        </cac:CommodityClassification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.6453</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>2</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">622078.28</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">4289031.25</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">10454.98</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-116445.65</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">4415931.88</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0104</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:CommodityClassification>
                          <cbc:ItemClassificationCode listID="TSP">08055010</cbc:ItemClassificationCode><!-- BT-158/BT-158-1 Identificatorul clasificării articolului(cod Nomenclatura Combinată (EU Combined Nomenclature) pentru Fructe şi fructe cu coajă”)/ Identificatorul schemei -->
                        </cac:CommodityClassification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.0987</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>3</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">94104.55</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">662151.44</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">3589.66</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-19458.05</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">685199.15</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0106</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.2813</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>4</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">3764335.51</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">25444505.23</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">63265.49</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-650523.32</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">26158294.04</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0107</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">6.9490</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>5</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">51772.34</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">379456.48</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">2980.02</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-654.54</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">383091.04</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0108</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.3995</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>6</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">20807.57</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">137685.72</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">757.66</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-4664.27</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">143107.65</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0201</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">6.8777</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>7</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">217932.24</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">1371322.68</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">3662.64</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-41460.64</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">1416445.96</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0203</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">6.4995</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>8</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">137142.39</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">875772.03</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">2305.01</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-26705.29</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">904782.33</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0204</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">6.5974</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>9</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">40993.25</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">282140.46</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">1568.00</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-8434.52</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">292142.98</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0205</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.1266</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>10</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">32676.41</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">105566.28</cbc:LineExtensionAmount>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>false</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Discount</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">548.95</cbc:Amount>
                      </cac:AllowanceCharge>
                      <cac:AllowanceCharge>
                        <cbc:ChargeIndicator>true</cbc:ChargeIndicator>
                        <cbc:AllowanceChargeReasonCode>ZZZ</cbc:AllowanceChargeReasonCode>
                        <cbc:AllowanceChargeReason>Mutually defined</cbc:AllowanceChargeReason>
                        <cbc:Amount currencyID="RON">-6057.84</cbc:Amount>
                        <cbc:BaseAmount currencyID="RON">112173.07</cbc:BaseAmount>
                      </cac:AllowanceCharge>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0330</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">3.4328</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>11</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">2730.01</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">318422.49</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>Vignieta</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0452</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">116.6378</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>12</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">958.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">115615.43</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0454</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">120.6842</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>13</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">125.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">3009.43</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0501</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">24.0754</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>14</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">35.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">13.50</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>Taxa Ulei</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0520</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">0.3857</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>15</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">8875.75</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">52726.75</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0540</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">5.9405</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>16</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">538.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">64490.35</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0541</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">119.8705</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>17</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">17.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">281.13</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0550</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">16.5371</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>18</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">639.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">13339.83</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0552</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">20.8761</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>19</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1084.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">11739.14</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0632</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">10.8295</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>20</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">5.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">20.96</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0640</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">4.1920</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>21</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">9.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">570.37</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0702</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">63.3744</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>22</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">198.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">2662.44</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0710</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">13.4467</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>23</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">36.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">876.06</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0724</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">24.3350</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>24</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">382.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">6304.10</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0810</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">16.5029</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>25</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">18.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">254.65</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0812</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>9.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">14.1472</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>26</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">14.61</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>Mancare</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0820</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">14.6100</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>27</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">2228.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">15754.58</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0824</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>9.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.0712</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>28</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">40.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">606.29</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0830</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">15.1573</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>29</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1242.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">6866.22</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0832</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>9.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">5.5284</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>30</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">64.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">448.73</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0851</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>5.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">7.0114</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>31</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1359.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">25135.83</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0854</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">18.4958</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>32</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">6.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">247.39</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>0856</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>5.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">41.2317</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>33</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">2315.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">10417.50</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>9000</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">4.5000</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>34</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">1.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">1.12</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>9008</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">1.1200</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                    <cac:InvoiceLine>
                      <cbc:ID>35</cbc:ID>
                      <cbc:InvoicedQuantity unitCode="C62">15629.00</cbc:InvoicedQuantity>
                      <cbc:LineExtensionAmount currencyID="RON">209892.26</cbc:LineExtensionAmount>
                      <cac:Item>
                        <cbc:Name>item name</cbc:Name>
                        <cac:SellersItemIdentification>
                          <cbc:ID>9012</cbc:ID>
                        </cac:SellersItemIdentification>
                        <cac:ClassifiedTaxCategory>
                          <cbc:ID>S</cbc:ID>
                          <cbc:Percent>19.00</cbc:Percent>
                          <cac:TaxScheme>
                            <cbc:ID>VAT</cbc:ID>
                          </cac:TaxScheme>
                        </cac:ClassifiedTaxCategory>
                      </cac:Item>
                      <cac:Price>
                        <cbc:PriceAmount currencyID="RON">13.4297</cbc:PriceAmount>
                        <cbc:BaseQuantity unitCode="C62">1</cbc:BaseQuantity>
                      </cac:Price>
                    </cac:InvoiceLine>
                  </Invoice>
              structura xml pentru CN:
                summary: CN
                description: structura xml pentru CN
                value:
                  <?xml version="1.0" encoding="UTF-8"?>
                  <!--

                      Licensed under European Union Public Licence (EUPL) version 1.2.

                  -->
                  <!-- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  -->
                  <!--                                                                                -->
                  <!--     Note - The purpose is to illustrate a credit note instance with minimum    -->
                  <!--     contents technically (but probably insufficient from business perspective) -->
                  <!--                                                                                -->
                  <!-- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  -->

                  <CreditNote
                      xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
                      xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
                      xmlns="urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2">

                      <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:efactura.mfinante.ro:CIUS-RO:1.0.0</cbc:CustomizationID>
                      <cbc:ID>2018-112</cbc:ID>
                      <cbc:IssueDate>2018-07-31</cbc:IssueDate>
                      <cbc:CreditNoteTypeCode>381</cbc:CreditNoteTypeCode>
                      <cbc:DocumentCurrencyCode>SEK</cbc:DocumentCurrencyCode>
                      <cbc:TaxCurrencyCode>RON</cbc:TaxCurrencyCode>
                      <cbc:BuyerReference>ACE22</cbc:BuyerReference>

                      <cac:AccountingSupplierParty>
                          <cac:Party>
                              <cbc:EndpointID schemeID="0007">1234512345</cbc:EndpointID>
                              <cac:PostalAddress>
                                  <cbc:StreetName>line1</cbc:StreetName>
                                  <cbc:CityName>SECTOR1</cbc:CityName>
                                  <cbc:PostalZone>013329</cbc:PostalZone>
                                  <cbc:CountrySubentity>RO-B</cbc:CountrySubentity>
                                  <cac:Country>
                                      <cbc:IdentificationCode>RO</cbc:IdentificationCode>
                                  </cac:Country>
                              </cac:PostalAddress>
                              <cac:PartyTaxScheme>
                                  <cbc:CompanyID>SE123451234501</cbc:CompanyID>
                                  <cac:TaxScheme>
                                      <cbc:ID>VAT</cbc:ID>
                                  </cac:TaxScheme>
                              </cac:PartyTaxScheme>
                              <cac:PartyLegalEntity>
                                  <cbc:RegistrationName>Säljbolaget AB</cbc:RegistrationName>
                              </cac:PartyLegalEntity>
                          </cac:Party>
                      </cac:AccountingSupplierParty>

                      <cac:AccountingCustomerParty>
                          <cac:Party>
                              <cbc:EndpointID schemeID="0007">9876543210</cbc:EndpointID>
                              <cac:PostalAddress>
                                  <cbc:StreetName>BD DECEBAL NR 1 ET1</cbc:StreetName>
                                  <cbc:CityName>ARAD</cbc:CityName>
                                  <cbc:PostalZone>123456</cbc:PostalZone>
                                  <cbc:CountrySubentity>RO-AR</cbc:CountrySubentity>
                                  <cac:Country>
                                      <cbc:IdentificationCode>RO</cbc:IdentificationCode>
                                  </cac:Country>
                              </cac:PostalAddress>
                              <cac:PartyLegalEntity>
                                  <cbc:RegistrationName>Centrala Inköps Handelsbolag</cbc:RegistrationName>
                              </cac:PartyLegalEntity>
                          </cac:Party>
                      </cac:AccountingCustomerParty>

                      <cac:TaxTotal>
                          <cbc:TaxAmount currencyID="SEK">100</cbc:TaxAmount>
                          <cac:TaxSubtotal>
                              <cbc:TaxableAmount currencyID="SEK">400</cbc:TaxableAmount>
                              <cbc:TaxAmount currencyID="SEK">100</cbc:TaxAmount>
                              <cac:TaxCategory>
                                  <cbc:ID>S</cbc:ID>
                                  <cbc:Percent>25</cbc:Percent>
                                  <cac:TaxScheme>
                                      <cbc:ID>VAT</cbc:ID>
                                  </cac:TaxScheme>
                              </cac:TaxCategory>
                          </cac:TaxSubtotal>
                      </cac:TaxTotal>

                      <cac:TaxTotal>
                          <cbc:TaxAmount currencyID="RON">249</cbc:TaxAmount>
                      </cac:TaxTotal>

                      <cac:LegalMonetaryTotal>
                          <cbc:LineExtensionAmount currencyID="SEK">400</cbc:LineExtensionAmount>
                          <cbc:TaxExclusiveAmount currencyID="SEK">400</cbc:TaxExclusiveAmount>
                          <cbc:TaxInclusiveAmount currencyID="SEK">500</cbc:TaxInclusiveAmount>
                          <cbc:PayableAmount currencyID="SEK">500</cbc:PayableAmount>
                      </cac:LegalMonetaryTotal>

                      <cac:CreditNoteLine>
                          <cbc:ID>1</cbc:ID>
                          <cbc:CreditedQuantity unitCode="MON">1</cbc:CreditedQuantity>
                          <cbc:LineExtensionAmount currencyID="SEK">400</cbc:LineExtensionAmount>
                          <cac:Item>
                              <cbc:Name>Service fee</cbc:Name>
                              <cac:ClassifiedTaxCategory>
                                  <cbc:ID>S</cbc:ID>
                                  <cbc:Percent>25</cbc:Percent>
                                  <cac:TaxScheme>
                                      <cbc:ID>VAT</cbc:ID>
                                  </cac:TaxScheme>
                              </cac:ClassifiedTaxCategory>
                          </cac:Item>
                          <cac:Price>
                              <cbc:PriceAmount currencyID="SEK">400</cbc:PriceAmount>
                          </cac:Price>
                      </cac:CreditNoteLine>

                  </CreditNote>
              structura xml pentru CII:
                summary: CII
                description: structura xml pentru CII
                value:
                  <?xml version="1.0" encoding="utf-8"?>
                  <!--

                      Licensed under European Union Public Licence (EUPL) version 1.2.

                  -->
                  <!-- XML instance generated by Andreas Pelekies -->
                  <!-- Example 3: Subscription for EN16931 -->
                  <!-- Timestamp: 2017-08-24 00:00:00 +0200 -->
                  <rsm:CrossIndustryInvoice xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                      xmlns:qdt="urn:un:unece:uncefact:data:standard:QualifiedDataType:100"
                      xmlns:udt="urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100"
                      xmlns:rsm="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100"
                      xmlns:ram="urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100">
                      <rsm:ExchangedDocumentContext>
                          <ram:GuidelineSpecifiedDocumentContextParameter>
                              <ram:ID>urn:cen.eu:en16931:2017</ram:ID>
                          </ram:GuidelineSpecifiedDocumentContextParameter>
                      </rsm:ExchangedDocumentContext>
                      <rsm:ExchangedDocument>
                          <ram:ID>TOSL108</ram:ID>
                          <ram:TypeCode>380</ram:TypeCode>
                          <ram:IssueDateTime>
                              <udt:DateTimeString format="102">20130410</udt:DateTimeString>
                          </ram:IssueDateTime>
                          <ram:IncludedNote>
                              <ram:Content>Contract was established through our website</ram:Content>
                          </ram:IncludedNote>
                      </rsm:ExchangedDocument>
                      <rsm:SupplyChainTradeTransaction>
                          <ram:IncludedSupplyChainTradeLineItem>
                              <ram:AssociatedDocumentLineDocument>
                                  <ram:LineID>1</ram:LineID>
                              </ram:AssociatedDocumentLineDocument>
                              <ram:SpecifiedTradeProduct>
                                  <ram:Name>Paper subscription</ram:Name>
                                  <ram:Description>Subscription fee 1st quarter</ram:Description>
                              </ram:SpecifiedTradeProduct>
                              <ram:SpecifiedLineTradeAgreement>
                                  <ram:NetPriceProductTradePrice>
                                      <ram:ChargeAmount>800</ram:ChargeAmount>
                                  </ram:NetPriceProductTradePrice>
                              </ram:SpecifiedLineTradeAgreement>
                              <ram:SpecifiedLineTradeDelivery>
                                  <ram:BilledQuantity unitCode="C62">1</ram:BilledQuantity>
                              </ram:SpecifiedLineTradeDelivery>
                              <ram:SpecifiedLineTradeSettlement>
                                  <ram:ApplicableTradeTax>
                                      <ram:TypeCode>VAT</ram:TypeCode>
                                      <ram:CategoryCode>S</ram:CategoryCode>
                                      <ram:RateApplicablePercent>25</ram:RateApplicablePercent>
                                  </ram:ApplicableTradeTax>
                                  <ram:SpecifiedTradeSettlementLineMonetarySummation>
                                      <ram:LineTotalAmount>800</ram:LineTotalAmount>
                                  </ram:SpecifiedTradeSettlementLineMonetarySummation>
                              </ram:SpecifiedLineTradeSettlement>
                          </ram:IncludedSupplyChainTradeLineItem>
                          <ram:ApplicableHeaderTradeAgreement>
                              <ram:SellerTradeParty>
                                  <ram:Name>SubscriptionSeller</ram:Name>
                                  <ram:SpecifiedLegalOrganization>
                                      <ram:ID>DK16356706</ram:ID>
                                  </ram:SpecifiedLegalOrganization>
                                  <ram:DefinedTradeContact>
                                      <ram:EmailURIUniversalCommunication>
                                          <ram:URIID>antonio@SubscriptionsSeller.dk</ram:URIID>
                                      </ram:EmailURIUniversalCommunication>
                                  </ram:DefinedTradeContact>
                                  <ram:PostalTradeAddress>
                                      <ram:PostcodeCode>54321</ram:PostcodeCode>
                                      <ram:LineOne>Main street 2, Building 4</ram:LineOne>
                                      <ram:CityName>Big city</ram:CityName>
                                      <ram:CountryID>DK</ram:CountryID>
                                  </ram:PostalTradeAddress>
                                  <ram:SpecifiedTaxRegistration>
                                      <ram:ID schemeID="VA">DK16356706</ram:ID>
                                  </ram:SpecifiedTaxRegistration>
                              </ram:SellerTradeParty>
                              <ram:BuyerTradeParty>
                                  <ram:GlobalID schemeID="0088">5790000435975</ram:GlobalID>
                                  <ram:Name>Buyercompany ltd</ram:Name>
                                  <ram:PostalTradeAddress>
                                      <ram:PostcodeCode>101</ram:PostcodeCode>
                                      <ram:LineOne>Anystreet, Building 1</ram:LineOne>
                                      <ram:CityName>Anytown</ram:CityName>
                                      <ram:CountryID>DK</ram:CountryID>
                                  </ram:PostalTradeAddress>
                              </ram:BuyerTradeParty>
                              <ram:ContractReferencedDocument>
                                  <ram:IssuerAssignedID>SUBSCR571</ram:IssuerAssignedID>
                              </ram:ContractReferencedDocument>
                          </ram:ApplicableHeaderTradeAgreement>
                          <ram:ApplicableHeaderTradeDelivery/>
                          <ram:ApplicableHeaderTradeSettlement>
                              <ram:PaymentReference>Payref1</ram:PaymentReference>
                              <ram:InvoiceCurrencyCode>DKK</ram:InvoiceCurrencyCode>
                              <ram:SpecifiedTradeSettlementPaymentMeans>
                                  <ram:TypeCode>30</ram:TypeCode>
                                  <ram:PayeePartyCreditorFinancialAccount>
                                      <ram:IBANID>DK1212341234123412</ram:IBANID>
                                  </ram:PayeePartyCreditorFinancialAccount>
                              </ram:SpecifiedTradeSettlementPaymentMeans>
                              <ram:SpecifiedTradeSettlementPaymentMeans>
                                  <ram:TypeCode>30</ram:TypeCode>
                                  <ram:PayeePartyCreditorFinancialAccount>
                                      <ram:IBANID>DK1212341234123412</ram:IBANID>
                                  </ram:PayeePartyCreditorFinancialAccount>
                              </ram:SpecifiedTradeSettlementPaymentMeans>
                              <ram:ApplicableTradeTax>
                                  <ram:CalculatedAmount>225</ram:CalculatedAmount>
                                  <ram:TypeCode>VAT</ram:TypeCode>
                                  <ram:BasisAmount>900</ram:BasisAmount>
                                  <ram:CategoryCode>S</ram:CategoryCode>
                                  <ram:RateApplicablePercent>25</ram:RateApplicablePercent>
                              </ram:ApplicableTradeTax>
                              <ram:BillingSpecifiedPeriod>
                                  <ram:StartDateTime>
                                      <udt:DateTimeString format="102">20130101</udt:DateTimeString>
                                  </ram:StartDateTime>
                                  <ram:EndDateTime>
                                      <udt:DateTimeString format="102">20130401</udt:DateTimeString>
                                  </ram:EndDateTime>
                              </ram:BillingSpecifiedPeriod>
                              <ram:SpecifiedTradeAllowanceCharge>
                                  <ram:ChargeIndicator>
                                      <udt:Indicator>true</udt:Indicator>
                                  </ram:ChargeIndicator>
                                  <ram:ActualAmount>100</ram:ActualAmount>
                                  <ram:ReasonCode>AA</ram:ReasonCode>
                                  <ram:Reason>Freight charge</ram:Reason>
                                  <ram:CategoryTradeTax>
                                      <ram:TypeCode>VAT</ram:TypeCode>
                                      <ram:CategoryCode>S</ram:CategoryCode>
                                      <ram:RateApplicablePercent>25</ram:RateApplicablePercent>
                                  </ram:CategoryTradeTax>
                              </ram:SpecifiedTradeAllowanceCharge>
                              <ram:SpecifiedTradePaymentTerms>
                                  <ram:DueDateDateTime><udt:DateTimeString format="102">20130510</udt:DateTimeString></ram:DueDateDateTime>
                              </ram:SpecifiedTradePaymentTerms>
                              <ram:SpecifiedTradeSettlementHeaderMonetarySummation>
                                  <ram:LineTotalAmount>800</ram:LineTotalAmount>
                                  <ram:ChargeTotalAmount>100</ram:ChargeTotalAmount>
                                  <ram:TaxBasisTotalAmount>900</ram:TaxBasisTotalAmount>
                                  <ram:TaxTotalAmount currencyID="DKK">225</ram:TaxTotalAmount>
                                  <ram:GrandTotalAmount>1125</ram:GrandTotalAmount>
                                  <ram:DuePayableAmount>1125</ram:DuePayableAmount>
                              </ram:SpecifiedTradeSettlementHeaderMonetarySummation>
                          </ram:ApplicableHeaderTradeSettlement>
                      </rsm:SupplyChainTradeTransaction>
                  </rsm:CrossIndustryInvoice>
              structura xml pentru RASP:
                summary: RASP
                description: structura xml pentru RASP
                value:
                  <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                  <header xmlns="mfp:anaf:dgti:spv:reqMesaj:v1" index_incarcare="191823" message="mesaj de test, standard RASP"/>
        required: true
      responses:
        200:
          description: Operatie realizata cu succes
          content:
            application/xml:
              schema:
                $ref: #/components/schemas/Header
              examples:
                factura a fost incarcata cu succes:
                  summary: depunere cu succes
                  description: factura a fost incarcata cu succes
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202108051140" ExecutionStatus="0" index_incarcare="3828"/>
                nu a fost specificat un standard bun:
                  summary: standard invalid
                  description: nu a fost specificat un standard bun
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202108051144" ExecutionStatus="1">
                        <Errors errorMessage="Valorile acceptate pentru parametrul standard sunt UBL, CN, CII sau RASP"/>
                    </header>
                marimea fisierului estre prea mare:
                  summary: dimensiune fisier prea mare
                  description: marimea fisierului estre prea mare
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202108051144" ExecutionStatus="1">
                        <Errors errorMessage="Marime fisier transmis mai mare de 10 MB."/>
                    </header>
                cif-ul trebuie sa fie numeric:
                  summary: cif invalid
                  description: cif-ul trebuie sa fie numeric
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202210121019" ExecutionStatus="1">
                        <Errors errorMessage="CIF introdus= 123a nu este un numar"/>
                    </header>
                nu aveti dreptul de incarcare:
                  summary: lispsa drepturi
                  description: nu aveti dreptul de incarcare
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202210121036" ExecutionStatus="1">
                        <Errors errorMessage="Nu exista niciun CIF pentru care sa aveti drept in SPV"/>
                    </header>
                nu aveti dreptul de incarcare pentru cif-ul specificat in request:
                  summary: lispsa drepturi cif
                  description: nu aveti dreptul de incarcare pentru cif-ul specificat in request
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202210121034" ExecutionStatus="1">
                        <Errors errorMessage="Nu aveti drept in SPV pentru CIF=1234"/>
                    </header>
                fisierul transmis nu respecta structura UBL sau CII:
                  summary: fisier transmis invalid
                  description: fisierul transmis nu respecta structura UBL sau CII
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202108051144" ExecutionStatus="1">
                        <Errors errorMessage="Fisierul transmis nu este valid. org.xml.sax.SAXParseException; lineNumber: 15; columnNumber: 155; cvc-elt.1.a: Cannot find the declaration of element 'Invoice1'. "/>
                    </header>
                parametrul extern este completat dar este invalid:
                  summary: parametrul extern invalid
                  description: parametrul extern este completat dar este invalid
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202407041615" ExecutionStatus="1">
                        <Errors errorMessage="Daca parametrul extern trebuie completat, valoarea acceptata este DA"/>
                    </header>
                parametrul autofactura este completat dar este invalid:
                  summary: parametrul autofactura invalid
                  description: parametrul autofactura este completat dar este invalid
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202401260957" ExecutionStatus="1">
                        <Errors errorMessage="Daca parametrul autofacturare trebuie completat, valoarea acceptata este DA"/>
                    </header>
                parametrul executare este completat dar este invalid:
                  summary: parametrul executare invalid
                  description: parametrul executare este completat dar este invalid
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202408041615" ExecutionStatus="1">
                        <Errors errorMessage="Daca parametrul executare trebuie completat, valoarea acceptata este DA"/>
                    </header>
                parametrul executare este completat dar cif-ul nu este inregistrat in Registrul RO e-Factura executari silite:
                  summary: parametrul executare=DA, cif nu apare in Registrul RO e-Factura executari silite
                  description: parametrul executare este completat dar cif-ul nu este inregistrat in Registrul RO e-Factura executari silite
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202408071704" ExecutionStatus="1">
                        <Errors errorMessage="CIF introdus= 1234 nu este inregistrat in Registrul RO e-Factura executari silite"/>
                    </header>
                a fost atinsa limita de apeluri zilnice:
                  summary: limita apeluri zilnice atinsa
                  description: a fost atinsa limita de apeluri zilnice
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202401260957" ExecutionStatus="1">
                        <Errors errorMessage="S-au incarcat deja 1000 de mesaje de tip RASP pentru cui=1234 in cursul zilei"/>
                    </header>
                eroare tehnica:
                  summary: eroare tehnica
                  description: eroare tehnica
                  value:
                    <?xml version="1.0" encoding="UTF-8" standalone="yes"?>
                    <header xmlns="mfp:anaf:dgti:spv:respUploadFisier:v1" dateResponse="202210121034" ExecutionStatus="1">
                        <Errors errorMessage="A aparut o eroare tehnica. Cod: XXX"/>
                    </header>
        400:
          description: Solicitare incorecta
          content:
            application/json:
              schema:
                $ref: #/components/schemas/CustomErrorMessage
              examples:
                nu ati atasat nimic in request body:
                  summary: lipsa request body
                  description: nu ati atasat nimic in request body
                  value:
                    timestamp: 05-08-2021 12:04:01
                    status: 400
                    error: Bad Request
                    message: Trebuie sa aveti atasat in request un fisier de tip xml
                nu ati completat parametrul standard sau cif:
                  summary: lipsa parametrii standard sau cif
                  description: nu ati completat parametrul standard sau cif
                  value:
                    timestamp: 05-08-2021 12:04:01
                    status: 400
                    error: Bad Request
                    message: Parametrii standard si cif sunt obligatorii
        500:
          description: Internal Server Error
          content:
            */*:
              schema:
                $ref: #/components/schemas/CustomErrorMessage
components:
  schemas:
    CustomErrorMessage:
      type: object
      properties:
        timestamp:
          type: string
          format: date-time
        status:
          type: integer
          format: int32
        error:
          type: string
        message:
          type: string
    ErrorsType:
      type: object
      properties:
        errorMessage:
          type: string
          xml:
            attribute: true
    Header:
      type: object
      properties:
        errors:
          type: array
          xml:
            name: Errors
          items:
            $ref: #/components/schemas/ErrorsType
        dateResponse:
          type: string
          xml:
            attribute: true
        executionStatus:
          type: integer
          format: int32
          xml:
            name: ExecutionStatus
            attribute: true
        indexIncarcare:
          type: integer
          format: int64
          xml:
            name: index_incarcare
            attribute: true
      xml:
        name: header
