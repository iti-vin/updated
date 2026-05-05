import { Combobox, Divider, Group, Image, Text, TextInput, TextInputProps, useCombobox } from "@mantine/core";
import { useState } from "react";
import countryData from "shared/assets/data/country-phone-code.json";

interface Props extends TextInputProps {
  label: string;
  placeholder: string;
  onCountryChange?: (countryCode: string) => void;
  isCountryDisabled?: boolean;
}

interface CountryItems {
  value: string;
  label: string;
  image: string;
}

export function MobileNumberInput({ label, placeholder, onCountryChange, value, onChange, ...props }: Props) {
  const combobox = useCombobox();
  const countryCode = countryData.countryCode;
  const [selectedCountry, setSelectedCountry] = useState<CountryItems>(countryCode[0]);

  return (
    <TextInput
      {...props}
      className="w-full"
      label={label}
      placeholder={placeholder}
      size="md"
      radius={8}
      maxLength={10}
      value={value}
      onChange={onChange}
      leftSectionPointerEvents="auto"
      leftSectionWidth={150}
      styles={{
        input: {
          paddingLeft: 155,
          color: "var(--dark-gray)",
          fontSize: "16px",
        },
        label: {
          color: "var(--dark-gray)",
          fontSize: "16px",
          paddingBottom: "2px",
        },
        section: props.isCountryDisabled
          ? { backgroundColor: "var(--disabledBg)", borderRadius: "8px 0 0 8px", borderRight: "1px solid #cfd5da" }
          : undefined,
      }}
      leftSection={
        <Group gap={8} wrap="nowrap" align="center" style={{ height: "100%" }}>
          <Combobox store={combobox}>
            <Combobox.Target>
              <Group
                gap={5}
                wrap="nowrap"
                style={{
                  width: "120px",
                  cursor: props.isCountryDisabled ? "not-allowed" : "pointer",
                  paddingLeft: 8,
                }}
                onClick={() => !props.isCountryDisabled && combobox.toggleDropdown()}>
                <Image
                  src={selectedCountry.image}
                  className={`rounded-full w-8 ${props.isCountryDisabled ? "opacity-50" : ""}`}
                />
                <Text
                  className={`text-nowrap text-base ${props.isCountryDisabled ? "text-[var(--disabledText)]" : "text-[var(--dark-gray)]"}`}>
                  {selectedCountry.label}
                </Text>
              </Group>
            </Combobox.Target>

            <Combobox.Dropdown>
              <Combobox.Options>
                {countryCode.map((country) => (
                  <Combobox.Option
                    key={country.value}
                    value={country.value}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setSelectedCountry(country);
                      onCountryChange?.(country.value);
                      combobox.closeDropdown();
                    }}>
                    <Group wrap="nowrap">
                      <Image src={country.image} className="rounded-full w-8" />
                      <Text className="text-base text-[var(--dark-gray)] text-nowrap">{country.label}</Text>
                    </Group>
                  </Combobox.Option>
                ))}
              </Combobox.Options>
            </Combobox.Dropdown>
          </Combobox>

          {!props.isCountryDisabled && <Divider orientation="vertical" className="h-full" />}
        </Group>
      }
    />
  );
}
