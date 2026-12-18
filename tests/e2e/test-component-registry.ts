import { BaseTest } from "../base/base-test";
import { RadarAreaValues } from "../../src/constants/radar-area-values";
import { UITextElements } from "../../src/constants/ui-text-elements";
import { Lists } from "../../src/constants/lists";
import { Components } from "../../src/constants/components";
import { TestInputs } from "../../src/constants/test-inputs";
import { Versions } from "../../src/constants/versions";
import * as allure from "allure-js-commons";

/** Реестр компонентов. */
export class TestComponentRegistry extends BaseTest {
  private readonly SHOW_ALL_COMPONENTS: string = "Показать все компоненты";

  /** Реестр компонентов, отображение. */
  public async testComponentRegistryDisplay(): Promise<void> {
    await allure.description(`Реестр компонентов, отображение.`);
    await allure.suite(`Реестр компонентов, отображение.`);
    await allure.allureId("1513491");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1513491", "TestCase 1513491");
    await allure.link(
      "https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1543718",
      "TASK 1543718",
      "link",
    );
    await allure.severity("critical");

    const fourPointFivePointZero: string = "4.5.0";
    const systemIoPipelines: string = "System.IO.Pipelines";
    const fourPointFive: string = "4.5";
    const fourPointFivePointTwo: string = "4.5.2";
    const textDefault: string = "default";

    await allure.step(`1 и 2. Пользователь авторизован в сервисе, открыт реестр компонентов, отсутствуют избранные 
компоненты. Проверить отображение страницы по умолчанию.`, async () => {
      await this.impersonateAsUserWithReadOrWritePermissions(false);

      await this.componentPage.checkText({ pageText: "Отсутствуют избранные компоненты" });
      await this.componentPage.checkLinksCount(this.SHOW_ALL_COMPONENTS, 1);
    });

    const listFirstPart: string[] = [
      "minipass-pipeline",
      Components.PIP,
      "Pipelines.Sockets.Unofficial",
      "python-pip-whl",
      "python3-pip",
      systemIoPipelines,
    ];

    const listSecondPart: string[] = [
      "System.IO.Pipes",
      "System.IO.Pipes.AccessControl",
      "unpipe",
      "WireMock.Net.OpenApiParser",
    ];

    await allure.step(`3. Нажать "Показать все компоненты".`, async () => {
      await this.componentPage.clickOnLink(this.SHOW_ALL_COMPONENTS);
      await this.componentPage.checkTextTotalComponentsWithAnyNumber();
      await this.componentPage.fillInSearchInput(Components.PIP);
      await this.componentPage.checkFavoritesIndicator(10);
      await this.componentPage.checkTableComponentsOrProducts([...listFirstPart, ...listSecondPart]);
    });

    const listOfVersions: string[] = ["8.0", "7.0", "6.0", "5.0", fourPointFive];

    await allure.step(`4. В списке выбрать любой компонент и раскрыть экспандер.`, async () => {
      await this.componentPage.clickOnExpander(systemIoPipelines);
      await this.componentPage.checkFavoritesIndicator(15);
      await this.componentPage.checkTableComponentsOrProducts([...listFirstPart, ...listOfVersions, ...listSecondPart]);
    });

    const listOfPackages: string[] = ["4.5.3", fourPointFivePointTwo, fourPointFivePointZero];

    await allure.step(`5. В списке выбрать любую версию компонента и раскрыть экспандер.`, async () => {
      await this.componentPage.clickOnExpander(fourPointFive);
      await this.componentPage.checkFavoritesIndicator(18);
      await this.componentPage.checkTableComponentsOrProducts([
        ...listFirstPart,
        ...listOfVersions,
        ...listOfPackages,
        ...listSecondPart,
      ]);
    });

    await allure.step(`6. В списке выбрать любой пакет компонента и раскрыть экспандер.`, async () => {
      const listOfAssemblies: string[] = [textDefault];

      await this.componentPage.clickOnExpander(fourPointFivePointZero);
      await this.componentPage.checkFavoritesIndicator(19);
      await this.componentPage.checkTableComponentsOrProducts([
        ...listFirstPart,
        ...listOfVersions,
        ...listOfPackages,
        ...listOfAssemblies,
        ...listSecondPart,
      ]);
    });

    await allure.step(`7. Нажать на название любого компонента.`, async () => {
      await this.componentPage.checkHref(systemIoPipelines, "/components/component/system_io_pipelines");
    });

    await allure.step(`8. Нажать на номер любой версии компонента.`, async () => {
      await this.componentPage.checkHref(fourPointFive, "/components/componentVersion/system_io_pipelines__4_5", true);
    });

    await allure.step(`9. Нажать на любой пакет компонента.`, async () => {
      await this.componentPage.checkHref(
        fourPointFivePointTwo,
        "/components/componentPackage/nuget__System_IO_Pipelines__4_5_2",
      );
    });

    await allure.step(`10. Нажать на любую сборку по конфигурации.`, async () => {
      await this.componentPage.checkHref(
        textDefault,
        "/components/componentConfiguration/5bed7a4cc08a75806ae243d4635f41c0c4415fbc74a8acb255d454aaedf9f2d6",
      );
      await this.componentPage.clickOnFunnelIcon();
    });
  }

  /** Реестр компонентов, фильтр 'Верифицированная версия', отображение. */
  public async testComponentRegistryFilterVerifiedVersionDisplay(): Promise<void> {
    await allure.description(`Реестр компонентов, фильтр 'Верифицированная версия', отображение.`);
    await allure.suite(`Реестр компонентов, фильтр 'Верифицированная версия', отображение.`);
    await allure.allureId("1536276");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1536276", "TestCase 1536276");
    await allure.link(
      "https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1561612",
      "TASK 1561612",
      "link",
    );
    await allure.severity("critical");

    await allure.step(`1. Предусловие: Пользователь с правами на чтение паспортов компонентов авторизован в сервисе. 
Открыт реестр компонентов.`, async () => {
      await this.impersonateAsUserWithReadOrWritePermissions(false);
      await this.componentPage.clickOnTitle();
      await this.componentPage.clickOnLink(UITextElements.ALL_COMPONENTS_TAB);
    });

    await allure.step(`2. Открыть блок фильтров.`, async () => {
      await this.componentPage.clickOnFunnelIcon();
      await this.componentPage.checkResetFiltersButton();
      await this.componentPage.checkComboBoxInFilter(UITextElements.VERIFIED_VERSION);
    });

    await allure.step(`3. Нажать на поле фильтра`, async () => {
      await this.componentPage.clickOnComboBoxInFilter(UITextElements.VERIFIED_VERSION);
      await this.componentPage.clickOnElementWithText(UITextElements.YES);
      await this.componentPage.clickOnResetFiltersButton();
      await this.componentPage.clickOnComboBoxInFilter(UITextElements.VERIFIED_VERSION);
      await this.componentPage.clickOnElementWithText(UITextElements.NO);
    });

    await allure.step(`4. Перейти в паспорт версии компонента, вкладка "Пакеты" → Открыть блок фильтров.`, async () => {
      await this.componentPage.clickOnLink(Components.ACCORDSDK);

      await this.componentInformationPage.clickOnLink(UITextElements.VERSIONS_TAB);
      await this.componentInformationPage.clickOnLink(Versions.VERSION_ACCORDSDK);

      await this.componentVersionInformationPage.clickOnLink(UITextElements.PACKAGES_TAB);
      await this.componentVersionInformationPage.clickOnFunnelIcon();
      await this.componentVersionInformationPage.checkResetFiltersButton();
      await this.componentVersionInformationPage.checkComboBoxInFilter(UITextElements.VERIFIED_VERSION);
    });

    await allure.step(`5. Нажать на поле фильтра.`, async () => {
      await this.componentVersionInformationPage.clickOnComboBoxInFilter(UITextElements.VERIFIED_VERSION);
      await this.componentVersionInformationPage.clickOnElementWithText(UITextElements.YES);
      await this.componentVersionInformationPage.clickOnResetFiltersButton();
      await this.componentVersionInformationPage.clickOnComboBoxInFilter(UITextElements.VERIFIED_VERSION);
      await this.componentVersionInformationPage.clickOnElementWithText(UITextElements.NO);
    });

    await allure.step(`6. Проверить наличие фильтра в блоке фильтра на страницах: паспорт компонента → вкладка 
"Версии" паспорт  компонента → вкладка "Компоненты-потребители", паспорт версии компонента → вкладка 
"Компоненты-потребители".`, async () => {
      await this.componentVersionInformationPage.clickOnLink(Components.ACCORDSDK);

      await this.componentInformationPage.clickOnLink(UITextElements.VERSIONS_TAB);
      await this.componentInformationPage.clickOnFunnelIcon();
      await this.componentInformationPage.checkResetFiltersButton();
      await this.componentInformationPage.checkComboBoxInFilter(UITextElements.VERIFIED_VERSION, false);
      await this.componentInformationPage.clickOnLink(UITextElements.CONSUMER_COMPONENTS_TAB);
      await this.componentInformationPage.clickOnFunnelIcon();
      await this.componentInformationPage.checkResetFiltersButton();
      await this.componentInformationPage.checkComboBoxInFilter(UITextElements.VERIFIED_VERSION, false);
      await this.componentInformationPage.clickOnLink(UITextElements.VERSIONS_TAB);
      await this.componentInformationPage.clickOnLink(Versions.VERSION_ACCORDSDK);

      await this.componentVersionInformationPage.clickOnLink(UITextElements.CONSUMER_COMPONENTS_TAB);
      await this.componentVersionInformationPage.clickOnFunnelIcon();
      await this.componentVersionInformationPage.checkResetFiltersButton();
      await this.componentVersionInformationPage.checkComboBoxInFilter(UITextElements.VERIFIED_VERSION, false);
    });
  }

  /** Реестр компонентов, блок фильтра, отображение. */
  public async testComponentRegistryFilterBlockDisplay(): Promise<void> {
    await allure.description(`Реестр компонентов, блок фильтра, отображение.`);
    await allure.suite(`Реестр компонентов, блок фильтра, отображение.`);
    await allure.allureId("1565480");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1565480", "TestCase 1565480");
    await allure.link(
      "https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1579173",
      "TASK 1579173",
      "link",
    );
    await allure.severity("critical");

    await allure.step(`1. Предусловие: Пользователь с правами на чтение паспортов компонентов авторизован в сервисе, 
открыт реестр компонентов на вкладке "Все компоненты".`, async () => {
      await this.impersonateAsUserWithReadOrWritePermissions(false);
      await this.componentPage.clickOnTitle();
      await this.componentPage.clickOnLink(UITextElements.ALL_COMPONENTS_TAB);
    });

    await allure.step(`2. Нажать на иконку воронки.`, async () => {
      await this.componentPage.clickOnFunnelIcon();
      await this.componentPage.clickOnCloseFilterBlockIcon();
      await this.componentPage.clickOnFunnelIcon();
      await this.componentPage.checkResetFiltersButton();
      await this.componentPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.componentPage.checkComboBoxInFilter(UITextElements.TEXT_PROGRAMMING_LANGUAGE);
      await this.componentPage.checkComboBoxInFilter(UITextElements.LICENSE);
      await this.componentPage.checkComboBoxInFilter(UITextElements.TECHNICAL_EXPERT);
      await this.componentPage.checkComboBoxInFilter(UITextElements.COMPONENT_TYPE);
      await this.componentPage.checkComboBoxInFilter(UITextElements.DEVELOPMENT_STATUS);
      await this.componentPage.checkComboBoxInFilter("Документация");
      await this.componentPage.checkComboBoxInFilter(UITextElements.VERIFIED_VERSION);
      await this.componentPage.checkComboBoxInFilter(UITextElements.PACKAGE_MANAGER);
      await this.componentPage.checkComboBoxInFilter("Продукт-потребитель");
      await this.componentPage.checkComboBoxInFilter(UITextElements.RESPONSIBLE_FOR_IMPLEMENTATION);
      await this.componentPage.checkComboBoxInFilter(UITextElements.LINKS);
      await this.componentPage.checkComboBoxInFilter(UITextElements.PLATFORM);
      await this.componentPage.checkComboBoxInFilter("Компонент-потребитель");
      await this.componentPage.checkComboBoxInFilter(UITextElements.OWNER);
    });

    await allure.step(`3. Обновить страницу сервиса.`, async () => {
      await this.componentPage.refreshPage();
      await this.componentPage.checkResetFiltersButton(false);
      await this.componentPage.clickOnFunnelIcon();
    });
  }

  /** Реестр компонентов, фильтр 'Зона техрадара'. */
  public async testComponentRegistryFilterTechnicalRadarArea(): Promise<void> {
    await allure.description(`Реестр компонентов, фильтр 'Зона техрадара'.`);
    await allure.suite(`Реестр компонентов, фильтр 'Зона техрадара'.`);
    await allure.allureId("1565481");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1565481", "TestCase 1565481");
    await allure.link(
      "https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1579183",
      "TASK 1579183",
      "link",
    );
    await allure.severity("critical");

    const title: string[] = ["Компонент, версия, пакет, конфигурация"];
    const firstValue: string[] = ["@aashutoshrathi/word-wrap"];

    await allure.step(`1. Предусловие: Пользователь с правами на чтение паспортов компонентов авторизован в сервисе, 
открыт реестр компонентов на вкладке "Все компоненты", открыт блок фильтров.`, async () => {
      await this.impersonateAsUserWithReadOrWritePermissions(false);

      await this.componentPage.clickOnTitle();
      await this.componentPage.clickOnLink(UITextElements.ALL_COMPONENTS_TAB);
      await this.componentPage.clickOnFunnelIcon();
      await this.componentPage.checkResetFiltersButton();
      await this.componentPage.checkTableHeadings(title);
      await this.componentPage.checkTableTextValues(firstValue);
    });

    await allure.step(`2. В фильтре 'Зона техрадара' нажать на экспандер.`, async () => {
      await this.componentPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.componentPage.clickOnComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
    });

    await allure.step(`3. В фильтре 'Зона техрадара' выбрать одно любое значение.`, async () => {
      const value: string[] = [Components.BASH];

      await this.componentPage.checkTextTotalComponentsWithAnyNumber();
      await this.componentPage.clickOnElementInComboBoxInFilter(RadarAreaValues.RECOMMENDED);
      await this.componentPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.RECOMMENDED);
      await this.componentPage.checkTextComponentsFoundWithAnyNumber();
      await this.componentPage.checkTableTextValues(value);
    });

    await allure.step(`4. В фильтре 'Зона техрадара' выбрать еще одно любое значение.`, async () => {
      const tempTextComponentsFoundFirst: string = await this.componentPage.getTextComponentsFoundWithAnyNumber();

      await this.componentPage.clickOnElementInComboBoxInFilter(RadarAreaValues.PILOTED_BY);
      await this.componentPage.checkComboBoxListAndTextInFilter(
        UITextElements.TECHNICAL_RADAR_AREA + UITextElements.COLON_SPACE_TWO,
        Lists.COMBO_BOX_LIST_FILTER_TECHNICAL_RADAR_AREA,
      );
      await this.componentPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.PILOTED_BY);
      await this.componentPage.checkText({ pageText: tempTextComponentsFoundFirst, visible: false });
    });

    await allure.step(`5. Закрыть выпадающий список.`, async () => {
      await this.componentPage.checkComboBoxInFilter(
        UITextElements.TECHNICAL_RADAR_AREA + UITextElements.COLON_SPACE_TWO,
      );
      await this.componentPage.clickOnComboBoxInFilter(
        UITextElements.TECHNICAL_RADAR_AREA + UITextElements.COLON_SPACE_TWO,
      );
    });

    await allure.step(`6. Открыть выпадающий список, проверить отображение выбранных значений.`, async () => {
      await this.componentPage.checkComboBoxInFilter(
        UITextElements.TECHNICAL_RADAR_AREA + UITextElements.COLON_SPACE_TWO,
      );
      await this.componentPage.clickOnComboBoxInFilter(
        UITextElements.TECHNICAL_RADAR_AREA + UITextElements.COLON_SPACE_TWO,
      );
      await this.componentPage.checkComboBoxListAndTextInFilter(
        UITextElements.TECHNICAL_RADAR_AREA + UITextElements.COLON_SPACE_TWO,
        Lists.COMBO_BOX_LIST_FILTER_TECHNICAL_RADAR_AREA,
      );
      await this.componentPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.RECOMMENDED);
      await this.componentPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.PILOTED_BY);
    });

    await allure.step(`7. Выбрать все значения в фильтре.`, async () => {
      await this.componentPage.clickOnElementInComboBoxInFilter(RadarAreaValues.INTERESTED_IN);
      await this.componentPage.clickOnElementInComboBoxInFilter(RadarAreaValues.AVOID);
      await this.componentPage.clickOnElementInComboBoxInFilter(RadarAreaValues.RADAR_AREA_IS_UNKNOWN);
      await this.componentPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.INTERESTED_IN);
      await this.componentPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.AVOID);
      await this.componentPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.RADAR_AREA_IS_UNKNOWN);
    });

    await allure.step(`8. Нажать "Сбросить фильтр".`, async () => {
      const tempTextComponentsFoundSecond: string = await this.componentPage.getTextComponentsFoundWithAnyNumber();

      await this.componentPage.clickOnResetFiltersButton();
      await this.componentPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.componentPage.checkTableTextValues(firstValue);
      await this.componentPage.checkText({ pageText: tempTextComponentsFoundSecond.slice(7, -11), visible: false });
    });
  }

  /** Реестр компонентов, вкладка 'Избранное', нет избранного. */
  public async testComponentRegistryFavoritesTabNoFavorites(): Promise<void> {
    await allure.description(`Реестр компонентов, вкладка 'Избранное', нет избранного.`);
    await allure.suite(`Реестр компонентов, вкладка 'Избранное', нет избранного.`);
    await allure.allureId("1567145");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1567145", "TestCase 1567145");
    await allure.link(
      "https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1580041",
      "TASK 1580041",
      "link",
    );
    await allure.severity("critical");

    await allure.step(`1. Предусловие: Пользователь с правами на чтение паспортов компонентов авторизован в сервисе, 
открыт реестр компонентов на вкладке "Все компоненты", отсутствуют избранные субъекты компонента.`, async () => {
      await this.impersonateAsUserWithReadOrWritePermissions(false);
      await this.componentPage.clickOnTitle();
      await this.componentPage.clickOnLink(UITextElements.ALL_COMPONENTS_TAB);
    });

    await allure.step(`2. Перейти на вкладку 'Избранное'.`, async () => {
      await this.componentPage.clickOnLink(UITextElements.FAVORITES);
      await this.componentPage.checkText({ pageText: "Отсутствуют избранные компоненты" });
    });

    await allure.step(`3. Нажать "Показать все компоненты".`, async () => {
      await this.componentPage.clickOnLink(this.SHOW_ALL_COMPONENTS);
      await this.componentPage.checkTextTotalComponentsWithAnyNumber();
      await this.componentPage.checkActiveTab(UITextElements.ALL_COMPONENTS_TAB);
    });
  }

  /** Поиск компонента, невалидные данные. */
  public async testComponentSearchInvalidData(): Promise<void> {
    await allure.description(`Поиск компонента, невалидные данные.`);
    await allure.suite(`Поиск компонента, невалидные данные.`);
    await allure.allureId("1513326");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1513326", "TestCase 1513326");
    await allure.link(
      "https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1534643",
      "TASK 1534643",
      "link",
    );
    await allure.severity("critical");

    await allure.step(`1. Предусловие: Пользователь авторизован в сервисе, открыта страница 
"Компоненты".`, async () => {
      await this.componentPage.clickOnLink(UITextElements.ALL_COMPONENTS_TAB);
    });

    await allure.step(`2. В поле поиска ввести: наименование несуществующего 
компонента/цифры/спец символы.`, async () => {
      await this.componentPage.fillInSearchInput(TestInputs.SPECIAL_CHARACTERS);
      await this.componentPage.checkTextComponentsFound(0);
      await this.componentPage.checkText({ pageText: UITextElements.NOTHING_FOUND });
    });
  }

  /** Поиск компонента, валидные данные. */
  public async testComponentSearchValidData(): Promise<void> {
    await allure.description(`Поиск компонента, валидные данные.`);
    await allure.suite(`Поиск компонента, валидные данные.`);
    await allure.allureId("1513325");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1513325", "TestCase 1513325");
    await allure.link(
      "https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1535707",
      "TASK 1535707",
      "link",
    );
    await allure.severity("critical");

    const componentsFound: number = 1;

    await allure.step(`1. Предусловие: Пользователь авторизован в сервисе, открыта страница "Компоненты" → Вкладка 
"Все компоненты".`, async () => {
      await this.componentPage.clickOnLink(UITextElements.ALL_COMPONENTS_TAB);
      await this.componentPage.checkTextTotalComponentsWithAnyNumber();
    });

    await allure.step(`2. В поле поиска ввести часть наименования компонента. Убираем у константы 
"Components.ACCORDSDK" последний символ.`, async () => {
      await this.componentPage.fillInSearchInput(Components.ACCORDSDK.slice(0, -1));
      await this.componentPage.checkCrossIcon();

      // Проверяем, что текст 'accordsd' выделен жёлтым цветом
      await this.componentPage.checkYellowBacklight(Components.ACCORDSDK.slice(0, -1));
      await this.componentPage.checkTextComponentsFound(componentsFound);
    });

    await allure.step(`3. Изменить поисковый запрос, ввести пробелы перед и после наименования 
компонента.`, async () => {
      await this.componentPage.fillInSearchInput(` ${Components.ACCORDSDK} `);
      await this.componentPage.checkYellowBacklight(Components.ACCORDSDK);
      await this.componentPage.checkTextComponentsFound(componentsFound);
    });

    await allure.step(`4. Очистить поле поиска, нажав крестик.`, async () => {
      await this.componentPage.clickOnCrossIcon();
      await this.componentPage.checkSearchInput("");
      await this.componentPage.checkTextTotalComponentsWithAnyNumber();
    });

    await allure.step(`5. В поле поиска ввести наименование компонента в верхнем регистре/смешанном регистре/нижнем 
регистре.`, async () => {
      await this.componentPage.fillInSearchInput(Components.ACCORDSDK.toUpperCase());
      await this.componentPage.checkYellowBacklight(Components.ACCORDSDK);
      await this.componentPage.checkTextComponentsFound(componentsFound);
    });

    await allure.step(`6. Перейти к интересующему результату поиска`, async () => {
      await this.componentPage.clickOnLink(Components.ACCORDSDK);
      await this.componentInformationPage.checkFirstComboBox(UITextElements.ABSENT);
    });

    await allure.step(`7. Вернуться в реестр компонентов.`, async () => {
      await this.componentInformationPage.clickOnTitle();

      await this.componentPage.clickOnLink(UITextElements.ALL_COMPONENTS_TAB);
      await this.componentPage.checkTextTotalComponentsWithAnyNumber();
      await this.componentPage.checkSearchInput("");
    });
  }

  /** Реестр компонентов, переход по ссылкам. */
  public async testComponentRegistryClickingOnLinks(): Promise<void> {
    await allure.description(`Реестр компонентов, переход по ссылкам.`);
    await allure.suite(`Реестр компонентов, переход по ссылкам.`);
    await allure.allureId("1567144");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1567144", "TestCase 1567144");
    await allure.link(
      "https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1587940",
      "TASK 1587940",
      "link",
    );
    await allure.severity("critical");

    const documentationVersionTenTwo: string = "Документация (по версии 10.2)";
    const componentFmt: string = "fmt";
    const licenseMit: string = "MIT";

    await allure.step(`1. Предусловие: Пользователь с правами на чтение паспортов компонентов авторизован в сервисе, 
открыт паспорт компонента на вкладке "Общая информация".`, async () => {
      await this.componentPage.clickOnLink(UITextElements.ALL_COMPONENTS_TAB);
      await this.componentPage.fillInSearchInput(componentFmt);
      await this.componentPage.clickOnLink(componentFmt);
    });

    await allure.step(`2. Перейти по ссылке на документацию последней версии.`, async () => {
      await this.componentInformationPage.checkTargetBlank(documentationVersionTenTwo);
      await this.componentInformationPage.checkHref(
        documentationVersionTenTwo,
        "https://tfs.example.ru/tfs/exampletc1/DEP_Components/_git/contrib_fmt?path=%2FREADME.md&version=GBdevelop",
        false,
      );
    });

    await allure.step(`3. Перейти по ссылке на Artifactory.`, async () => {
      await this.componentInformationPage.checkTargetBlank(UITextElements.ARTIFACTORY);
      await this.componentInformationPage.checkHref(
        UITextElements.ARTIFACTORY,
        "https://10.0.23.87/ui/repos/tree/General/components-conan/platform-1.6/fmt",
        false,
      );
    });

    await allure.step(`4. Перейти по ссылке на лицензию.`, async () => {
      await this.componentInformationPage.checkTargetBlank(licenseMit);
      await this.componentInformationPage.checkHref(
        licenseMit,
        "https://tfs.example.ru/tfs/exampletc1/DEP_Components/_git/contrib_fmt?path=%2FLICENSE&version=GBdevelop",
        false,
      );
    });
  }
}
