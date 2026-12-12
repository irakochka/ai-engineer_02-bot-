export const convertCurrencyPresenter = {
    formatHint: "Формат: /convert <сумма> <из валюты> <в валюту>\nНапример: /convert 100 USD EUR",

    converted({amount, from, to, result, rate, date}) {
        return [
            `💱 ${amount.toLocaleString("en-US", {maximumSignificantDigits: 21})} ${from} = ${this.formatNumber(result)} ${to}`,
            `${date ? `Курс на ${date}` : "Курс"}: 1 ${from} = ${rate} ${to}`,
        ].join("\n");
    },

    invalidRequest() {
        return `🤔 Не понял запрос.\n${this.formatHint}`;
    },

    // currency — код неизвестной сервису валюты; если он отсутствует, указываются оба запрошенных кода
    unknownCurrency({currency, from, to}) {
        return `❌ Не знаю такую валюту (${currency ?? `${from} или ${to}`}).\n${this.formatHint}`;
    },

    ratesUnavailable() {
        return "⚠️ Сервис курсов сейчас недоступен, попробуй позже.";
    },

    // По умолчанию до 4 знаков после запятой с разделителем тысяч: 1152.375 → "1,152.375"
    formatNumber(value, maximumFractionDigits = 4, useGrouping = true) {
        return value.toLocaleString("en-US", {maximumFractionDigits, useGrouping});
    },
};
