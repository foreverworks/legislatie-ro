---
kind: "schema"
title: "F4102: schema XSD (Formular pentru înregistrarea aparatelor de marcat electronice fiscale instalate)"
source: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/4102.html"
version: "F4102 - Formular pentru înregistrarea aparatelor de marcat electronice fiscale (AMEF) instalate. Anexa 2C la Metodologia şi procedura de înregistrare a aparatelor de marcat electronice fiscale în etapa pre-operaţionalizare a Registrului - publicat în data de 11.06.2018 Soft A actualizat în data de 26.06.2024 Soft J actualizat în data de 26.06.2024 Schema XSD - F4102 actualizat în data de 26.06.2024 Structura XML - F4102 actualizat în data de 26.06.2024"
file_url: "https://static.anaf.ro/static/10/Anaf/Declaratii_R/AplicatiiDec/f4102_20240626.xsd"
file: null
file_sha256: "d8c76dfadd48f92a380672b17d5503a512560f9f257acb2ad60586ef754cc426"
last_modified: "2024-06-25"
observed_at: "2026-12-19"
---

# F4102: schema XSD (Formular pentru înregistrarea aparatelor de marcat electronice fiscale instalate)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns="mfp:anaf:dgti:f4102:declaratie:v1" targetNamespace="mfp:anaf:dgti:f4102:declaratie:v1" elementFormDefault="qualified" attributeFormDefault="unqualified" version="1.02" xml:lang="ro">
	<xs:element name="f4102" type="F4102Type"/>
	<xs:complexType name="F4102Type">
		<xs:complexContent>
			<xs:restriction base="xs:anyType">
				<xs:sequence>
					<xs:element name="utl" type="UtlType" maxOccurs="unbounded"/>
				</xs:sequence>
				<xs:attribute name="luna" type="IntInt1_12SType" use="required"/>
				<xs:attribute name="an" type="IntInt2018_2100SType" use="required"/>
				<xs:attribute name="totalPlata_A" type="IntPoz15SType" use="required"/>
				<xs:attribute name="cif" type="CifSType" use="required"/>
				<xs:attribute name="denDS" type="Str250" use="required"/>
				<xs:attribute name="cltD" type="IntInt0_1SType" use="required"/>
				<xs:attribute name="cltS" type="IntInt1_1SType" use="required"/>
				<xs:attribute name="telDS" type="Str10"/>
				<xs:attribute name="emailDS" type="Email250SType"/>
				<xs:attribute name="denPI" type="Str250" use="required"/>
				<xs:attribute name="cuiPI" type="CnpSType" use="required"/>
				<xs:attribute name="telPI" type="Str10" use="required"/>
				<xs:attribute name="emailPI" type="Email250SType" use="required"/>
				<xs:attribute name="cltPI" type="IntInt1_2SType" use="required"/>
				<xs:attribute name="altPI" type="Str250"/>
			</xs:restriction>
		</xs:complexContent>
	</xs:complexType>
	<xs:complexType name="UtlType">
		<xs:complexContent>
			<xs:restriction base="xs:anyType">
				<xs:sequence>
					<xs:element name="amef" type="AmefType" maxOccurs="unbounded"/>
				</xs:sequence>
				<xs:attribute name="cuiU" type="CifSType" use="required"/>
				<xs:attribute name="denU" type="Str250" use="required"/>

			</xs:restriction>
		</xs:complexContent>
	</xs:complexType>
	<xs:complexType name="AmefType">
		<xs:complexContent>
			<xs:restriction base="xs:anyType">
				<xs:attribute name="nrTS" type="Str13" use="required"/>
				<xs:attribute name="nrAmef" type="IntPoz10SType" use="required"/>
				<xs:attribute name="dataIA" type="DateSType" use="required"/>
				<xs:attribute name="judet" type="Int_listaCodJudSType"/>
				<xs:attribute name="localitate" type="Str250"/>
				<xs:attribute name="strada" type="Str250"/>
				<xs:attribute name="adrI" type="Str250"/>
				<xs:attribute name="nrAuto" type="Str10"/>
				<xs:attribute name="actAmb" type="IntInt0_1SType"/>
				<xs:attribute name="nesupravegheat" type="IntInt0_1SType"/>
			</xs:restriction>
		</xs:complexContent>
	</xs:complexType>
	<xs:simpleType name="IntInt1_12SType">
		<xs:restriction base="xs:integer">
			<xs:minInclusive value="1"/>
			<xs:maxInclusive value="12"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="IntInt2018_2100SType">
		<xs:restriction base="xs:integer">
			<xs:minInclusive value="2018"/>
			<xs:maxInclusive value="2100"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="IntPoz15SType">
		<xs:restriction base="xs:integer">
			<xs:minInclusive value="0"/>
			<xs:maxInclusive value="999999999999999"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="CifSType">
		<xs:restriction base="xs:token">
			<xs:pattern value="[1-9]\d{12}|[1-9]\d{1,9}"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="Str250">
		<xs:restriction base="xs:string">
			<xs:maxLength value="250"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="IntInt0_1SType">
		<xs:restriction base="xs:integer">
			<xs:minInclusive value="0"/>
			<xs:maxInclusive value="1"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="IntInt1_1SType">
		<xs:restriction base="xs:integer">
			<xs:minInclusive value="1"/>
			<xs:maxInclusive value="1"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="Str10">
		<xs:restriction base="xs:string">
			<xs:maxLength value="10"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="Email250SType">
		<xs:restriction base="xs:token">
			<xs:maxLength value="250"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="CnpSType">
		<xs:restriction base="xs:token">
			<xs:pattern value="[1-9]\d{12}"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="IntInt1_2SType">
		<xs:restriction base="xs:integer">
			<xs:minInclusive value="1"/>
			<xs:maxInclusive value="2"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="DateSType">
		<xs:restriction base="xs:token">
			<xs:pattern value="([1-9]|0[1-9]|[12][0-9]|3[01])\.([1-9]|0[1-9]|1[012])\.\d{4}"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="Str13">
		<xs:restriction base="xs:string">
			<xs:maxLength value="13"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="IntPoz10SType">
		<xs:restriction base="xs:integer">
			<xs:minInclusive value="0"/>
			<xs:maxInclusive value="9999999999"/>
		</xs:restriction>
	</xs:simpleType>
	<xs:simpleType name="Int_listaCodJudSType">
		<xs:restriction base="xs:integer">
			<xs:enumeration value="1"/>
			<xs:enumeration value="2"/>
			<xs:enumeration value="3"/>
			<xs:enumeration value="4"/>
			<xs:enumeration value="5"/>
			<xs:enumeration value="6"/>
			<xs:enumeration value="7"/>
			<xs:enumeration value="8"/>
			<xs:enumeration value="9"/>
			<xs:enumeration value="10"/>
			<xs:enumeration value="11"/>
			<xs:enumeration value="51"/>
			<xs:enumeration value="12"/>
			<xs:enumeration value="13"/>
			<xs:enumeration value="14"/>
			<xs:enumeration value="15"/>
			<xs:enumeration value="16"/>
			<xs:enumeration value="17"/>
			<xs:enumeration value="52"/>
			<xs:enumeration value="18"/>
			<xs:enumeration value="19"/>
			<xs:enumeration value="20"/>
			<xs:enumeration value="21"/>
			<xs:enumeration value="22"/>
			<xs:enumeration value="23"/>
			<xs:enumeration value="24"/>
			<xs:enumeration value="25"/>
			<xs:enumeration value="26"/>
			<xs:enumeration value="27"/>
			<xs:enumeration value="28"/>
			<xs:enumeration value="29"/>
			<xs:enumeration value="30"/>
			<xs:enumeration value="31"/>
			<xs:enumeration value="32"/>
			<xs:enumeration value="33"/>
			<xs:enumeration value="34"/>
			<xs:enumeration value="35"/>
			<xs:enumeration value="36"/>
			<xs:enumeration value="37"/>
			<xs:enumeration value="38"/>
			<xs:enumeration value="39"/>
			<xs:enumeration value="40"/>
		</xs:restriction>
	</xs:simpleType>
</xs:schema>
```
